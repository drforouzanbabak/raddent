import { FACEBOOK_REVIEWS } from "@/lib/facebook-reviews";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { CLINIC, SITE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Vélemények – fogorvos Szigetszentmiklóson",
  description:
    "Valódi páciensvélemények a szigetszentmiklósi RadDent fogászatról és Dr. Forouzan Babakról. Olvassa el, mit mondanak pácienseink a kíméletes, fájdalommentes ellátásról.",
  path: "/reviews",
  keywords: [
    "RadDent vélemények",
    "Dr Forouzan Babak vélemények",
    "fogorvos vélemények Szigetszentmiklós",
    "fogászat vélemények Szigetszentmiklós",
    "legjobb fogorvos Szigetszentmiklós",
    "fájdalommentes fogászat vélemény",
    "dentist reviews Szigetszentmiklós",
  ],
});

// Reviews hang off the clinic entity defined in the root layout (same @id),
// so search engines tie them to the RadDent business.
const reviewsJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${SITE_URL}/#dentist`,
  name: CLINIC.name,
  url: SITE_URL,
  review: FACEBOOK_REVIEWS.map((review) => ({
    "@type": "Review",
    author: { "@type": "Person", name: review.name },
    reviewBody: review.text,
    inLanguage: review.lang ?? "hu",
    publisher: { "@type": "Organization", name: "Facebook" },
  })),
});

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={reviewsJsonLd()} />
      {children}
    </>
  );
}
