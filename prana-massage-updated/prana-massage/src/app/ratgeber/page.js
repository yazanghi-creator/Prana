import Link from "next/link";
import { articles, lowestPrice, SITE_URL } from "@/lib/ratgeber";
import BookingButton from "@/components/BookingButton";

export const metadata = {
  title: "Ratgeber: Massagen & Behandlungen in Nürnberg | Prana Massage Praxis",
  description:
    "Prana-Heilung, Schröpfen, Schmerzfrei Massage, Hot Stone und mehr: Ablauf, Wirkung, Preise und für wen welche Behandlung passt. Prana Massage Praxis Nürnberg.",
  alternates: { canonical: `${SITE_URL}/ratgeber` },
  openGraph: {
    title: "Ratgeber | Prana Massage Praxis Nürnberg",
    description:
      "Alle Behandlungen der Prana Massage Praxis erklärt: Ablauf, Wirkung, Preise.",
    url: `${SITE_URL}/ratgeber`,
    siteName: "Prana Massage Praxis",
    locale: "de_DE",
    type: "website",
  },
};

export default function RatgeberPage() {
  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${SITE_URL}/ratgeber` },
    ],
  };

  return (
    <div className="bg-[#F4E1D2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <nav aria-label="Breadcrumb" className="text-sm text-[#4B2E1A]/60 mb-6">
          <Link href="/" className="hover:text-[#2F4F4F]">Startseite</Link>
          <span className="mx-2">/</span>
          <span className="text-[#4B2E1A]">Ratgeber</span>
        </nav>
        <span className="inline-block px-4 py-2 bg-[#2F4F4F]/10 text-[#2F4F4F] rounded-full text-sm font-medium mb-4">
          Ratgeber
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#4B2E1A] mb-4">
          Unsere Behandlungen <span className="text-[#2F4F4F]">erklärt</span>
        </h1>
        <p className="text-[#4B2E1A]/70 max-w-2xl">
          Hier erfahren Sie, wie unsere Behandlungen ablaufen, wofür sie sich eignen
          und was sie kosten. So finden Sie leichter die Behandlung, die zu Ihnen passt.
        </p>
      </section>

      {featured && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <Link
            href={`/ratgeber/${featured.slug}`}
            className="block rounded-3xl bg-gradient-to-br from-[#2F4F4F] to-[#4a7a7a] text-white p-8 sm:p-10 hover:shadow-2xl transition-shadow"
          >
            <span className="inline-block px-3 py-1 bg-white/15 rounded-full text-xs font-medium mb-4">
              Im Mittelpunkt unserer Praxis
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">{featured.title}</h2>
            <p className="text-white/85 max-w-2xl mb-6">{featured.teaser}</p>
            <span className="inline-flex items-center font-semibold underline underline-offset-4">
              Mehr über {featured.title} erfahren
            </span>
          </Link>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-[#4B2E1A] mb-6">Alle Behandlungen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((a) => {
            const from = lowestPrice(a);
            return (
              <Link
                key={a.slug}
                href={`/ratgeber/${a.slug}`}
                className="bg-[#A8D5BA]/40 hover:bg-[#A8D5BA]/70 rounded-2xl p-6 transition-colors flex flex-col"
              >
                <h3 className="text-lg font-bold text-[#4B2E1A] mb-2">{a.title}</h3>
                <p className="text-sm text-[#4B2E1A]/75 mb-4 flex-1">{a.teaser}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#2F4F4F]">Weiterlesen</span>
                  {from && <span className="text-[#4B2E1A]/70">ab {from}</span>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#A8D5BA] py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#4B2E1A] mb-3">Unsicher, was zu Ihnen passt?</h2>
          <p className="text-[#4B2E1A]/75 mb-6">
            Buchen Sie direkt einen Termin oder fragen Sie uns vorab, welche Behandlung für Sie am besten ist.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <BookingButton className="btn-primary px-8 py-3" />
            <Link
              href="/#contact"
              className="px-8 py-3 border-2 border-[#4B2E1A] text-[#4B2E1A] rounded-lg font-semibold hover:bg-[#4B2E1A] hover:text-white transition-all"
            >
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
