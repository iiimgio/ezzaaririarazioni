"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS, PUBLISHED_SERVICES_LIST } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

interface FormValues {
  nome: string;
  telefono: string;
  servizio: string;
  messaggio: string;
  privacy: boolean;
}

interface FormErrors {
  nome?: string;
  telefono?: string;
  servizio?: string;
  messaggio?: string;
  privacy?: string;
}

const INITIAL_VALUES: FormValues = {
  nome: "",
  telefono: "",
  servizio: "",
  messaggio: "",
  privacy: false,
};

function validateField(
  name: keyof FormValues,
  value: string | boolean
): string | undefined {
  if (name === "nome") {
    const text = String(value).trim();
    if (!text) return "Inserisci il tuo nome.";
    if (text.length < 2) return "Inserisci almeno 2 caratteri.";
  }
  if (name === "telefono") {
    const text = String(value).trim();
    if (!text) return "Inserisci un recapito telefonico per essere ricontattato.";
    const digits = text.replace(/\D/g, "");
    if (digits.length < 7) {
      return "Inserisci un numero di telefono valido (almeno 7 cifre).";
    }
  }
  if (name === "servizio") {
    if (!String(value).trim()) {
      return "Seleziona il tipo di intervento richiesto.";
    }
  }
  if (name === "messaggio") {
    const text = String(value).trim();
    if (!text) return "Descrivi brevemente il problema o il lavoro richiesto.";
    if (text.length < 10) {
      return "Aggiungi qualche dettaglio in più (almeno 10 caratteri).";
    }
  }
  if (name === "privacy") {
    if (!value) {
      return "Per procedere devi confermare di aver letto l'informativa privacy.";
    }
  }
  return undefined;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    field: keyof FormValues,
    value: string | boolean
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear existing error on input once resolved (per Modern Web Guidance)
    if (errors[field]) {
      const nextError = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {
      nome: validateField("nome", values.nome),
      telefono: validateField("telefono", values.telefono),
      servizio: validateField("servizio", values.servizio),
      messaggio: validateField("messaggio", values.messaggio),
      privacy: validateField("privacy", values.privacy),
    };

    setTouched({
      nome: true,
      telefono: true,
      servizio: true,
      messaggio: true,
      privacy: true,
    });
    setErrors(nextErrors);

    const firstInvalidKey = (
      ["nome", "telefono", "servizio", "messaggio", "privacy"] as const
    ).find((key) => Boolean(nextErrors[key]));

    if (firstInvalidKey) {
      const target = formRef.current?.querySelector<HTMLElement>(
        `#campo-${firstInvalidKey}`
      );
      target?.focus();
      return;
    }

    // Demo-only local confirmation: no data is transmitted to external services.
    setSubmittedDemo(true);
  };

  const resetDemoForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmittedDemo(false);
  };

  return (
    <section
      id="contatti"
      className="border-t border-[#E8ECEF] bg-white py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
              Contatti diretti
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#14283A] sm:text-4xl">
              Chiama o richiedi informazioni.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#252D33]/80">
              Per interventi idraulici a {BUSINESS.areaServed}, il modo più
              rapido è la chiamata diretta. In alternativa puoi usare il modulo
              qui accanto per preparare una richiesta di preventivo.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Verified Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#14283A] p-7 text-white sm:p-8">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
                  Recapiti verificati
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {BUSINESS.name}
                </h3>
                <p className="mt-1 text-sm text-[#E8ECEF]/80">
                  {BUSINESS.professional}
                </p>

                <dl className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D87942]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#E8ECEF]/75">
                        Telefono
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS.phoneHref}
                          className="text-lg font-bold text-white underline-offset-4 hover:underline"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D87942]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#E8ECEF]/75">
                        Email
                      </dt>
                      <dd className="mt-0.5 break-all">
                        <a
                          href={BUSINESS.emailHref}
                          className="text-base font-semibold text-white underline-offset-4 hover:underline"
                        >
                          {BUSINESS.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D87942]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#E8ECEF]/75">
                        Indirizzo e area operativa
                      </dt>
                      <dd className="mt-0.5 text-base font-semibold text-white">
                        {BUSINESS.fullAddress}
                      </dd>
                      <dd className="mt-0.5 text-sm text-[#E8ECEF]/80">
                        Area operativa: {BUSINESS.areaServed}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#D87942] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#C26530]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <MapPin className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
                  <span>Apri su Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Accessible Information Request Form (Demo Safe) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E8ECEF] bg-[#F7F7F4] p-6 sm:p-8">
              <h3 id="titolo-modulo" className="text-xl font-bold text-[#14283A]">
                Modulo richiesta informazioni
              </h3>
              <p className="mt-1.5 text-sm text-[#252D33]/75">
                Compila i campi per descrivere l&apos;intervento richiesto. In
                questa anteprima dimostrativa il modulo non invia dati a servizi
                esterni.
              </p>

              <div aria-live="polite" className="mt-4">
                {submittedDemo && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#31536B]/30 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#31536B]"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-bold text-[#14283A]">
                          Richiesta validata (modalità demo locale)
                        </p>
                        <p className="mt-1 leading-relaxed text-[#252D33]/85">
                          Grazie {values.nome}. In questa anteprima dimostrativa
                          i dati non vengono trasmessi ad alcun server esterno.
                          In versione attiva, questa richiesta potrà essere
                          recapitata all&apos;email scelta dal titolare previa
                          configurazione e approvazione.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#D87942] px-4 py-2 text-xs font-bold text-white hover:bg-[#C26530]"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Chiama {BUSINESS.phoneDisplay}</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetDemoForm}
                            className="inline-flex min-h-11 items-center rounded-lg border border-[#14283A]/20 bg-[#F7F7F4] px-4 py-2 text-xs font-semibold text-[#14283A] hover:bg-[#E8ECEF]"
                          >
                            Compila una nuova prova
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {!submittedDemo && (
                <form
                  ref={formRef}
                  aria-labelledby="titolo-modulo"
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-nome"
                        className="text-sm font-semibold text-[#14283A]"
                      >
                        Nome <span aria-hidden="true" className="text-[#D87942]">*</span>
                      </label>
                      <input
                        id="campo-nome"
                        name="nome"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        value={values.nome}
                        onChange={(e) => handleChange("nome", e.target.value)}
                        onBlur={() => handleBlur("nome")}
                        aria-invalid={touched.nome && Boolean(errors.nome) ? true : undefined}
                        aria-describedby={
                          touched.nome && errors.nome ? "errore-nome" : undefined
                        }
                        placeholder="Es. Marco Rossi"
                        className="min-h-12 w-full rounded-xl border border-[#31536B]/30 bg-white px-3.5 py-2.5 text-[#252D33] placeholder:text-[#252D33]/45 aria-[invalid=true]:border-red-600"
                      />
                      {touched.nome && errors.nome && (
                        <p id="errore-nome" className="text-xs font-medium text-red-700">
                          {errors.nome}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-telefono"
                        className="text-sm font-semibold text-[#14283A]"
                      >
                        Telefono <span aria-hidden="true" className="text-[#D87942]">*</span>
                      </label>
                      <input
                        id="campo-telefono"
                        name="telefono"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={values.telefono}
                        onChange={(e) => handleChange("telefono", e.target.value)}
                        onBlur={() => handleBlur("telefono")}
                        aria-invalid={
                          touched.telefono && Boolean(errors.telefono) ? true : undefined
                        }
                        aria-describedby={
                          touched.telefono && errors.telefono
                            ? "errore-telefono"
                            : undefined
                        }
                        placeholder="Es. 333 123 4567"
                        className="min-h-12 w-full rounded-xl border border-[#31536B]/30 bg-white px-3.5 py-2.5 text-[#252D33] placeholder:text-[#252D33]/45 aria-[invalid=true]:border-red-600"
                      />
                      {touched.telefono && errors.telefono && (
                        <p
                          id="errore-telefono"
                          className="text-xs font-medium text-red-700"
                        >
                          {errors.telefono}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campo-servizio"
                      className="text-sm font-semibold text-[#14283A]"
                    >
                      Servizio richiesto{" "}
                      <span aria-hidden="true" className="text-[#D87942]">*</span>
                    </label>
                    <select
                      id="campo-servizio"
                      name="servizio"
                      required
                      value={values.servizio}
                      onChange={(e) => handleChange("servizio", e.target.value)}
                      onBlur={() => handleBlur("servizio")}
                      aria-invalid={
                        touched.servizio && Boolean(errors.servizio) ? true : undefined
                      }
                      aria-describedby={
                        touched.servizio && errors.servizio
                          ? "errore-servizio"
                          : undefined
                      }
                      className="min-h-12 w-full rounded-xl border border-[#31536B]/30 bg-white px-3.5 py-2.5 text-[#252D33] aria-[invalid=true]:border-red-600"
                    >
                      <option value="">Seleziona un servizio...</option>
                      {PUBLISHED_SERVICES_LIST.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                      <option value="Altra richiesta di informazioni">
                        Altra richiesta di informazioni
                      </option>
                    </select>
                    {touched.servizio && errors.servizio && (
                      <p
                        id="errore-servizio"
                        className="text-xs font-medium text-red-700"
                      >
                        {errors.servizio}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campo-messaggio"
                      className="text-sm font-semibold text-[#14283A]"
                    >
                      Descrizione del problema o richiesta{" "}
                      <span aria-hidden="true" className="text-[#D87942]">*</span>
                    </label>
                    <span id="aiuto-messaggio" className="text-xs text-[#31536B]">
                      Indica zona (Ferrara o frazione) e dettagli utili
                      dell&apos;intervento.
                    </span>
                    <textarea
                      id="campo-messaggio"
                      name="messaggio"
                      rows={4}
                      required
                      value={values.messaggio}
                      onChange={(e) => handleChange("messaggio", e.target.value)}
                      onBlur={() => handleBlur("messaggio")}
                      aria-invalid={
                        touched.messaggio && Boolean(errors.messaggio)
                          ? true
                          : undefined
                      }
                      aria-describedby={
                        touched.messaggio && errors.messaggio
                          ? "aiuto-messaggio errore-messaggio"
                          : "aiuto-messaggio"
                      }
                      placeholder="Es. Perdita sotto il lavandino della cucina, zona Ferrara centro..."
                      className="w-full rounded-xl border border-[#31536B]/30 bg-white px-3.5 py-3 text-[#252D33] placeholder:text-[#252D33]/45 aria-[invalid=true]:border-red-600"
                    />
                    {touched.messaggio && errors.messaggio && (
                      <p
                        id="errore-messaggio"
                        className="text-xs font-medium text-red-700"
                      >
                        {errors.messaggio}
                      </p>
                    )}
                  </div>

                  {/* GDPR Information Notice & Checkbox */}
                  <div className="rounded-xl border border-[#E8ECEF] bg-white p-4">
                    <div className="flex items-start gap-3">
                      <input
                        id="campo-privacy"
                        name="privacy"
                        type="checkbox"
                        required
                        checked={values.privacy}
                        onChange={(e) => handleChange("privacy", e.target.checked)}
                        onBlur={() => handleBlur("privacy")}
                        aria-invalid={
                          touched.privacy && Boolean(errors.privacy) ? true : undefined
                        }
                        aria-describedby={
                          touched.privacy && errors.privacy
                            ? "errore-privacy"
                            : "nota-privacy"
                        }
                        className="mt-1 h-5 w-5 shrink-0 rounded border-[#31536B]/40"
                      />
                      <label
                        htmlFor="campo-privacy"
                        className="text-xs leading-relaxed text-[#252D33]/85"
                      >
                        Dichiaro di aver preso visione dell&apos;
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-[#14283A] underline underline-offset-2 hover:text-[#D87942]"
                        >
                          Informativa Privacy
                        </Link>
                        .{" "}
                        <span id="nota-privacy">
                          In questa demo locale nessun dato viene inviato o
                          archiviato su server esterni; l&apos;attivazione
                          dell&apos;invio richiede configurazione e conferma del
                          titolare.
                        </span>
                      </label>
                    </div>
                    {touched.privacy && errors.privacy && (
                      <p
                        id="errore-privacy"
                        className="mt-2 text-xs font-medium text-red-700"
                      >
                        {errors.privacy}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#14283A] px-6 py-3 text-base font-bold text-white transition-colors hover:bg-[#31536B] sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
                    <span>Invia richiesta (demo)</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
