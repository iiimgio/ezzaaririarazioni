import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import {
  BUSINESS,
  getServiceBySlug,
  SERVICE_CATEGORIES,
  SITE_URL,
} from "@/lib/business-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/servizi/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | ${BUSINESS.name}`,
      description: service.metaDescription,
      url: `${SITE_URL}/servizi/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = SERVICE_CATEGORIES.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Service Hero */}
        <section className="border-b border-[#E3E7E4] bg-[#FAFAF7] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <nav
              aria-label="Percorso"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#777F7D]"
            >
              <Link href="/" className="hover:text-[#183D46]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/servizi" className="hover:text-[#183D46]">
                Servizi
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[#183D46]">{service.title}</span>
            </nav>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                    Servizio {service.number} · {BUSINESS.areaServed}
                  </p>
                </div>

                <h1
                  id="contenuto-principale"
                  tabIndex={-1}
                  className="mt-4 text-3xl font-extrabold text-[#202827] outline-none sm:text-5xl lg:leading-[1.08]"
                >
                  {service.title}
                </h1>

                <p className="mt-5 text-base font-normal leading-[1.65] text-[#777F7D] sm:text-lg">
                  {service.heroLead}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#183D46] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Chiama {BUSINESS.phoneDisplay}</span>
                  </a>

                  <Link
                    href="/contatti"
                    className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#202827]/18 bg-white px-6 py-3 text-sm font-semibold text-[#202827] transition-colors hover:border-[#183D46] hover:text-[#183D46]"
                  >
                    Richiedi informazioni
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F0F2EF] shadow-[0_12px_32px_rgba(24,61,70,0.08)] sm:aspect-[16/11]">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Breakdown */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-[#202827] sm:text-3xl">
                In cosa consiste l&apos;intervento
              </h2>
              <p className="mt-4 text-base font-normal leading-[1.7] text-[#777F7D]">
                {service.extendedDescription}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#E3E7E4] pt-12 md:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-lg font-bold text-[#202827]">
                  Situazioni ed esigenze trattate
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#202827]/85 sm:text-base">
                  {service.whenUseful.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8CAEB1]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#202827]">
                  Tipologie di intervento
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#202827]/85 sm:text-base">
                  {service.interventions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#285965]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Useful Client Information */}
            <div className="mt-14 rounded-xl bg-[#F0F2EF] p-7 sm:p-9">
              <h3 className="text-lg font-bold text-[#202827]">
                Informazioni utili da comunicare al contatto
              </h3>
              <p className="mt-2 text-sm text-[#777F7D]">
                Condividere pochi dettagli pratici aiuta a valutare subito
                l&apos;intervento:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {service.helpfulInfo.map((tip, idx) => (
                  <li
                    key={tip}
                    className="border-t border-[#8CAEB1]/60 pt-3.5 text-sm leading-relaxed text-[#202827]"
                  >
                    <span className="block text-xs font-bold text-[#285965]">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 block">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Service Specific FAQs */}
        <section className="border-t border-[#E3E7E4] bg-[#FAFAF7] py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Domande frequenti
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#202827] sm:text-3xl">
                Dubbi comuni su {service.title.toLowerCase()}.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>

        {/* Links to Other Services */}
        <section className="border-t border-[#E3E7E4] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#202827]">
              Altri servizi idraulici
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/servizi/${other.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-[#E3E7E4] bg-[#FAFAF7] p-5 transition-colors hover:border-[#183D46]"
                >
                  <div>
                    <span className="text-xs font-bold text-[#8CAEB1]">
                      {other.number}
                    </span>
                    <p className="mt-1 text-base font-bold text-[#202827] group-hover:text-[#183D46]">
                      {other.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#285965] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
