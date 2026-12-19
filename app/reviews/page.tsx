"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useT } from "@/components/language-provider";
import {
  FACEBOOK_REVIEW_COUNT,
  FACEBOOK_REVIEWS,
  FACEBOOK_REVIEWS_URL,
} from "@/lib/facebook-reviews";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.99 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.563V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.99 22 12z" />
    </svg>
  );
}

export default function ReviewsPage() {
  const t = useT();
  const p = t.reviewsPage;

  return (
    <main>
      <section>
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {p.eyebrow}
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {p.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-300">
                {p.subtitle}
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white">
                <FacebookIcon className="size-4" />
                {p.recommendSummary.replace(
                  "{count}",
                  String(FACEBOOK_REVIEW_COUNT),
                )}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link
                href={FACEBOOK_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon className="mr-1 size-4" />
                {p.viewOnFacebook}
              </Link>
            </Button>
          </div>

          <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {FACEBOOK_REVIEWS.map((review) => (
              <article
                key={`${review.name}-${review.text.slice(0, 24)}`}
                lang={review.lang ?? "hu"}
                className="mb-4 flex break-inside-avoid flex-col gap-5 rounded-3xl border border-white/10 bg-white/3 p-6 transition hover:border-white/20 hover:bg-white/5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex gap-0.5 text-white"
                    aria-label={p.recommends}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-white" />
                    ))}
                  </div>
                  <FacebookIcon className="size-4 text-slate-500" />
                </div>
                <blockquote className="whitespace-pre-line text-sm leading-6 text-slate-200">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <footer className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <span className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white">
                    {review.name[0]}
                  </span>
                  <div className="text-sm">
                    <h2 className="font-medium text-white">{review.name}</h2>
                    <p className="text-xs text-slate-500">
                      {t.home.reviewsViaFacebook}
                    </p>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-[2.5rem] border border-white/10 bg-linear-to-br from-white/6 via-white/2 to-transparent p-10 sm:p-16">
            <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {t.home.ctaTitle}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  {t.home.ctaSubtitle}
                </p>
              </div>
              <Button asChild size="lg">
                <Link href="/appointment">
                  {t.home.bookAppointment}
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
