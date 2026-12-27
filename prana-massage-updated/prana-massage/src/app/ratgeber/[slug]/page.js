import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Check, AlertCircle } from "lucide-react";
import { articles, getArticle, getRelated, SITE_URL } from "@/lib/ratgeber";
import BookingButton from "@/components/BookingButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = `${SITE_URL}/ratgeber/${a.slug}`;
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: url },
    robots: a.draft ? { index: false, follow: true } : undefined,
    openGraph: {
      title: a.metaTitle,
      description: a.metaDescription,
      url,
      siteName: "Prana Massage Praxis",
      locale: "de_DE",
      type: "article",
    },
  };
}

function Todo({ text }) {
  return (
    <div className="border-2 border-dashed border-amber-500 bg-amber-50 text-amber-900 rounded-xl p-4 text-sm">
      <strong className="block mb-1">Text folgt</strong>
      {text}
    </div>
  );
}

function List({ items, icon: Icon, iconClass }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[#4B2E1A]/85">
          <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconClass}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function jsonLd(a) {
  const url = `${SITE_URL}/ratgeber/${a.slug}`;
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${SITE_URL}/ratgeber` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
    {
      "@type": "Service",
      name: a.title,
      description: a.metaDescription,
      url,
      areaServed: "Nürnberg",
      provider: {
        "@type": "HealthAndBeautyBusiness",
        name: "Prana Massage Praxis",
        url: SITE_URL,
        telephone: "+4917621440748",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sulzbacher Str. 94",
          addressLocality: "Nürnberg",
          postalCode: "90489",
          addressCountry: "DE",
        },
      },
      ...(a.prices.length && {
        offers: a.prices.map((p) => ({
          "@type": "Offer",
          name: `${a.title} ${p.duration}`,
          price: parseInt(p.price, 10),
          priceCurrency: "EUR",
        })),
      }),
    },
  ];
  if (a.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const related = getRelated(a);
  const pillar = a.slug !== "prana-heilung" ? getArticle("prana-heilung") : null;

  return (
    <article className="bg-[#F4E1D2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(a)) }}
      />

      {/* Header */}
      <header className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <nav aria-label="Breadcrumb" className="text-sm text-[#4B2E1A]/60 mb-6">
          <Link href="/" className="hover:text-[#2F4F4F]">Startseite</Link>
          <span className="mx-2">/</span>
          <Link href="/ratgeber" className="hover:text-[#2F4F4F]">Ratgeber</Link>
          <span className="mx-2">/</span>
          <span className="text-[#4B2E1A]">{a.title}</span>
        </nav>
        {a.draft && (
          <p className="inline-block mb-4 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
            Entwurf: wird erst nach Freigabe von Google indexiert
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#4B2E1A] mb-5 leading-tight">{a.h1}</h1>
        <p className="text-lg text-[#4B2E1A]/80 leading-relaxed">{a.intro}</p>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 space-y-10">
        {/* Price box */}
        {a.prices.length > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#2F4F4F] mb-3">Dauer und Preis</h2>
              <ul className="space-y-1">
                {a.prices.map((p) => (
                  <li key={p.duration} className="flex items-center gap-3 text-[#4B2E1A]">
                    <Clock className="w-4 h-4 text-[#2F4F4F]" aria-hidden="true" />
                    <span className="w-20">{p.duration}</span>
                    <span className="font-bold text-[#2F4F4F]">{p.price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <BookingButton className="btn-primary px-6 py-3 text-center" />
          </div>
        )}

        {/* Video */}
        {a.video && (
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
            <iframe
              width="100%"
              height="100%"
              src={a.video.src}
              title={a.video.title}
              frameBorder="0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {/* Body sections */}
        {a.sections.filter((s) => !s.todo).map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-bold text-[#4B2E1A] mb-3">{s.heading}</h2>
            {s.todo ? (
              <Todo text={s.todo} />
            ) : (
              <div className="space-y-3">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[#4B2E1A]/85 leading-relaxed">{p}</p>
                ))}
              </div>
            )}
          </section>
        ))}

        {a.benefits.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-[#4B2E1A] mb-3">Vorteile</h2>
            <List items={a.benefits} icon={Check} iconClass="text-[#2F4F4F]" />
          </section>
        )}

        {a.suitable.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-[#4B2E1A] mb-3">Für wen ist {a.title} geeignet?</h2>
            <List items={a.suitable} icon={Check} iconClass="text-[#2F4F4F]" />
          </section>
        )}

        {a.avoid.length > 0 && (
          <section className="bg-white/60 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-[#4B2E1A] mb-3">Wann Sie besser verzichten oder vorher fragen</h2>
            <List items={a.avoid} icon={AlertCircle} iconClass="text-amber-700" />
          </section>
        )}

        {a.faq.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-[#4B2E1A] mb-3">Häufige Fragen</h2>
            <div className="space-y-3">
              {a.faq.map((f) => (
                <details key={f.q} className="bg-white rounded-xl p-4 shadow-sm group">
                  <summary className="font-semibold text-[#4B2E1A] cursor-pointer list-none flex justify-between gap-4">
                    {f.q}
                    <span className="text-[#2F4F4F] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-[#4B2E1A]/80 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <p className="text-xs text-[#4B2E1A]/55">
          Unsere Behandlungen dienen dem Wohlbefinden und ersetzen keine ärztliche Diagnose oder Therapie.
        </p>
      </div>

      {/* Related + pillar */}
      <section className="bg-[#A8D5BA]/50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#4B2E1A] mb-6">Passende Behandlungen</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/ratgeber/${r.slug}`}
                className="bg-[#F4E1D2] rounded-2xl p-5 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-bold text-[#4B2E1A] mb-1">{r.title}</h3>
                <p className="text-sm text-[#4B2E1A]/70">{r.teaser}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 text-sm font-semibold">
            {pillar && !a.related.includes("prana-heilung") && (
              <Link href="/ratgeber/prana-heilung" className="text-[#2F4F4F] underline underline-offset-4">
                Was ist Prana-Heilung?
              </Link>
            )}
            <Link href="/ratgeber" className="text-[#2F4F4F] underline underline-offset-4">
              Alle Behandlungen im Ratgeber
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2F4F4F] py-12">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Termin in Nürnberg buchen</h2>
          <p className="text-white/80 mb-6">Prana Massage Praxis, Sulzbacher Str. 94, 90489 Nürnberg</p>
          <BookingButton className="inline-block bg-white text-[#2F4F4F] px-8 py-3 rounded-lg font-semibold hover:bg-[#F4E1D2] transition-colors" />
        </div>
      </section>
    </article>
  );
}
