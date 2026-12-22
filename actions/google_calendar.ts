import { google } from "googleapis";
import { getWeeklySchedule, type Patient } from "./google_sheet";
import {
  normalizeNotificationLang,
  type NotificationLang,
} from "@/lib/notification-lang";
import { buildBudapestISO } from "@/lib/budapest-time";
import { isBeforeFirstBookableDate } from "@/lib/site-config";

const SCOPES = ["https://www.googleapis.com/auth/calendar"];

const CLINIC_PHONE = "+36 70 746 0776";

const DESCRIPTION_STRINGS: Record<
  NotificationLang,
  {
    name: string;
    email: string;
    phone: string;
    notes: string;
    contact: (phone: string) => string;
  }
> = {
  en: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    notes: "Notes",
    contact: (phone) => `To reschedule or cancel, call the clinic: ${phone}`,
  },
  hu: {
    name: "Név",
    email: "E-mail",
    phone: "Telefon",
    notes: "Megjegyzések",
    contact: (phone) =>
      `Időpont módosításához vagy lemondásához hívja a rendelőt: ${phone}`,
  },
  fa: {
    name: "نام",
    email: "ایمیل",
    phone: "تلفن",
    notes: "یادداشت‌ها",
    contact: (phone) =>
      `برای تغییر یا لغو وقت، با کلینیک تماس بگیرید: ${phone}`,
  },
};

export type CalendarAttendee = {
  email: string;
  displayName?: string;
  responseStatus?: string;
};

export type CalendarEventInput = {
  summary: string;
  description?: string;
  location?: string;
  startDateTime: string; // ISO 8601
  endDateTime: string; // ISO 8601
  attendees?: CalendarAttendee[];
  reminders?: {
    useDefault: boolean;
    overrides?: Array<{
      method: "email" | "popup";
      minutes: number;
    }>;
  };
  extendedProperties?: {
    private?: Record<string, string>;
    shared?: Record<string, string>;
  };
};

export type CalendarEventUpdate = Partial<CalendarEventInput>;

const buildPatientDescription = (
  patient: Patient,
  language?: string,
): string => {
  const strings = DESCRIPTION_STRINGS[normalizeNotificationLang(language)];
  const lines: string[] = [];

  const fullName = [patient.firstName, patient.lastName]
    .filter(Boolean)
    .join(" ");
  if (fullName) lines.push(`${strings.name}: ${fullName}`);
  if (patient.email) lines.push(`${strings.email}: ${patient.email}`);
  if (patient.phone) lines.push(`${strings.phone}: ${patient.phone}`);
  if (patient.notes) lines.push(`${strings.notes}: ${patient.notes}`);
  lines.push("");
  lines.push(strings.contact(CLINIC_PHONE));

  return lines.join("\n");
};

export const createPatientCalendarEvent = async (
  patient: Patient,
  summary: string,
  startDateTime: string,
  endDateTime: string,
  location?: string,
  reminders?: CalendarEventInput["reminders"],
  language?: string,
) => {
  return createCalendarEvent({
    summary,
    description: buildPatientDescription(patient, language),
    location,
    startDateTime,
    endDateTime,
    attendees: patient.email
      ? [
          {
            email: patient.email,
            displayName: [patient.firstName, patient.lastName]
              .filter(Boolean)
              .join(" "),
          },
        ]
      : undefined,
    reminders,
    extendedProperties: {
      private: {
        patientId: patient.id,
        ...(language ? { language } : {}),
      },
    },
  });
};

const getGoogleCredentials = () => {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !privateKey) {
    throw new Error(
      "Missing Google service account credentials. Set GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY.",
    );
  }

  return {
    client_email: clientEmail,
    private_key: privateKey.replace(/\\n/g, "\n"),
  };
};

const getCalendarId = () => {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  if (!calendarId) {
    throw new Error("GOOGLE_CALENDAR_ID is not set");
  }

  return calendarId;
};

const isDelegatedServiceAccount = () =>
  Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_SUBJECT);

const getCalendarClient = async () => {
  const authOptions: Record<string, unknown> = {
    credentials: getGoogleCredentials(),
    scopes: SCOPES,
  };

  if (process.env.GOOGLE_SERVICE_ACCOUNT_SUBJECT) {
    authOptions.subject = process.env.GOOGLE_SERVICE_ACCOUNT_SUBJECT;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const auth = new google.auth.GoogleAuth(authOptions as any);
  return google.calendar({ version: "v3", auth });
};

const buildAttendees = (attendees?: CalendarAttendee[]) => {
  if (!attendees) return undefined;
  if (!isDelegatedServiceAccount()) {
    console.warn(
      "Skipping event attendees because service account delegation is not enabled.",
    );
    return undefined;
  }

  return attendees;
};

export const createCalendarEvent = async (event: CalendarEventInput) => {
  const calendarId = getCalendarId();
  const calendar = await getCalendarClient();

  const attendees = buildAttendees(event.attendees);

  const response = await calendar.events.insert({
    calendarId,
    requestBody: {
      summary: event.summary,
      description: event.description,
      location: event.location,
      start: {
        dateTime: event.startDateTime,
      },
      end: {
        dateTime: event.endDateTime,
      },
      attendees,
      reminders: event.reminders,
      extendedProperties: event.extendedProperties,
    },
    sendUpdates: attendees ? "all" : "none",
  });

  return response.data;
};

const SLOT_DURATION_MINUTES = 30;

export const addSlotDuration = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const total = hours * 60 + minutes + SLOT_DURATION_MINUTES;
  const nextHour = Math.floor(total / 60) % 24;
  const nextMinute = total % 60;
  return `${String(nextHour).padStart(2, "0")}:${String(nextMinute).padStart(2, "0")}`;
};

const weekdayFromIso = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
};

const minutesToTime = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

const buildDaySlots = (daySchedule: {
  startMinutes: number;
  endMinutes: number;
}) => {
  const slots: string[] = [];
  for (
    let minutes = daySchedule.startMinutes;
    minutes + SLOT_DURATION_MINUTES <= daySchedule.endMinutes;
    minutes += SLOT_DURATION_MINUTES
  ) {
    slots.push(minutesToTime(minutes));
  }
  return slots;
};

const rangesOverlap = (
  startA: string,
  endA: string,
  startB: string,
  endB: string,
) => {
  const a0 = Date.parse(startA);
  const a1 = Date.parse(endA);
  const b0 = Date.parse(startB);
  const b1 = Date.parse(endB);

  return a0 < b1 && a1 > b0;
};

export const getCalendarBusyTimes = async (date: string) => {
  const calendarId = getCalendarId();
  const calendar = await getCalendarClient();

  const response = await calendar.events.list({
    calendarId,
    timeMin: buildBudapestISO(date, "00:00"),
    timeMax: buildBudapestISO(date, "23:59"),
    timeZone: "Europe/Budapest",
    singleEvents: true,
    orderBy: "startTime",
    showDeleted: false,
  });

  const events = response.data.items ?? [];

  const busy = events
    .filter((event) => event.status !== "cancelled")
    .map((event) => {
      const start = event.start?.dateTime ?? event.start?.date;
      const end = event.end?.dateTime ?? event.end?.date;
      return { start, end };
    })
    .filter(
      (interval): interval is { start: string; end: string } =>
        Boolean(interval.start) && Boolean(interval.end),
    );

  // console.log(
  //   `[availability] ${date} – calendarId=${calendarId} events=${events.length} busy=`,
  //   busy,
  // );

  return busy;
};

export const getCalendarEventsForDate = async (date: string) => {
  const calendarId = getCalendarId();
  const calendar = await getCalendarClient();

  const response = await calendar.events.list({
    calendarId,
    timeMin: buildBudapestISO(date, "00:00"),
    timeMax: buildBudapestISO(date, "23:59"),
    timeZone: "Europe/Budapest",
    singleEvents: true,
    orderBy: "startTime",
    showDeleted: false,
  });

  return response.data.items ?? [];
};

export type DaySlot = { time: string; available: boolean };

export const getDaySlots = async (date: string): Promise<DaySlot[]> => {
  if (isBeforeFirstBookableDate(date)) {
    return [];
  }

  const schedule = await getWeeklySchedule();
  const daySchedule = schedule[weekdayFromIso(date)];

  if (!daySchedule) {
    return [];
  }

  const slots = buildDaySlots(daySchedule);
  const busyTimes = await getCalendarBusyTimes(date);

  return slots.map((slot) => {
    const slotStart = buildBudapestISO(date, slot);
    const slotEnd = buildBudapestISO(date, addSlotDuration(slot));

    const available = !busyTimes.some((interval) => {
      if (!interval.start || !interval.end) {
        return false;
      }
      return rangesOverlap(slotStart, slotEnd, interval.start, interval.end);
    });

    return { time: slot, available };
  });
};

export const isSlotAvailable = async (date: string, startTime: string) => {
  const slots = await getDaySlots(date);
  return slots.some((slot) => slot.time === startTime && slot.available);
};

export const updateCalendarEvent = async (
  eventId: string,
  event: CalendarEventUpdate,
) => {
  const calendarId = getCalendarId();
  const calendar = await getCalendarClient();

  const attendees = buildAttendees(event.attendees);

  const response = await calendar.events.patch({
    calendarId,
    eventId,
    requestBody: {
      summary: event.summary,
      description: event.description,
      location: event.location,
      start: event.startDateTime
        ? { dateTime: event.startDateTime }
        : undefined,
      end: event.endDateTime ? { dateTime: event.endDateTime } : undefined,
      attendees,
      reminders: event.reminders,
      extendedProperties: event.extendedProperties,
    },
    sendUpdates: attendees ? "all" : "none",
  });

  return response.data;
};

export const cancelCalendarEvent = async (eventId: string) => {
  const calendarId = getCalendarId();
  const calendar = await getCalendarClient();

  const response = await calendar.events.delete({
    calendarId,
    eventId,
    sendUpdates: "all",
  });

  return response.data;
};
