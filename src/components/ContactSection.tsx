"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

interface FormValues {
  nome: string;
  recapito: string;
  localita: string;
  servizio: string;
  messaggio: string;
  privacy: boolean;
  website: string; // honeypot antispam
}

interface FormErrors {
  nome?: string;
  recapito?: string;
  localita?: string;
  servizio?: string;
  messaggio?: string;
  privacy?: string;
}

const INITIAL_VALUES: FormValues = {
  nome: "",
  recapito: "",
  localita: "",
  servizio: "",
  messaggio: "",
  privacy: false,
  website: "",
};

function validateField(
  name: keyof FormErrors,
  value: string | boolean
): string | undefined {
  if (name === "nome") {
    const text = String(value).trim();
    if (!text) return "Inserisci il tuo nome.";
    if (text.length < 2) return "Inserisci almeno 2 caratteri.";
  }
  if (name === "recapito") {
    const text = String(value).trim();
    if (!text) return "Inserisci un numero di telefono o un indirizzo email.";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
    const digits = text.replace(/\D/g, "");
    if (!isEmail && digits.length < 7) {
      return "Inserisci un telefono valido oppure un'email valida.";
    }
  }
  if (name === "localita") {
    const text = String(value).trim();
    if (!text) return "Indica la tua località (es. Ferrara o frazione).";
    if (text.length < 2) return "Inserisci il nome della località.";
  }
  if (name === "servizio") {
    if (!String(value).trim()) return "Seleziona il tipo di intervento.";
  }
  if (name === "messaggio") {
    const text = String(value).trim();
    if (!text) return "Descrivi brevemente il problema o il lavoro.";
    if (text.length < 10) {
      return "Aggiungi qualche dettaglio in più (almeno 10 caratteri).";
    }
  }
  if (name === "privacy") {
    if (!value) return "Conferma la presa visione dell'informativa privacy.";
  }
  return undefined;
}

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormErrors, boolean>>
  >({});
  const [prepared, setPrepared] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== "website" && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Antispam honeypot check
    if (values.website.trim().length > 0) {
      return;
    }

    const nextErrors: FormErrors = {
      nome: validateField("nome", values.nome),
      recapito: validateField("recapito", values.recapito),
      localita: validateField("localita", values.localita),
      servizio: validateField("servizio", values.servizio),
      messaggio: validateField("messaggio", values.messaggio),
      privacy: validateField("privacy", values.privacy),
    };

    setTouched({
      nome: true,
      recapito: true,
      localita: true,
      servizio: true,
      messaggio: true,
      privacy: true,
    });
    setErrors(nextErrors);

    const firstInvalidKey = (
      [
        "nome",
        "recapito",
        "localita",
        "servizio",
        "messaggio",
        "privacy",
      ] as const
    ).find((key) => Boolean(nextErrors[key]));

    if (firstInvalidKey) {
      const target = formRef.current?.querySelector<HTMLElement>(
        `#campo-${firstInvalidKey}`
      );
      target?.focus();
      return;
    }

    setPrepared(true);
  };

  const mailtoUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Richiesta informazioni — ${values.servizio} (${values.localita})`
  )}&body=${encodeURIComponent(
    `Nome: ${values.nome}\nTelefono / Email: ${values.recapito}\nLocalità: ${values.localita}\nTipo di intervento: ${values.servizio}\n\nDescrizione:\n${values.messaggio}`
  )}`;

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setPrepared(false);
  };

  return (
    <section
      id="contatti"
      className={`bg-[#FAFAF7] ${
        standalone ? "py-14 sm:py-20" : "border-t border-[#E3E7E4] py-20 sm:py-28"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contacts + Map */}
          <Reveal className="lg:col-span-5">
            {!standalone && (
              <>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                    Contatti e sede
                  </p>
                </div>
                <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl">
                  Recapiti diretti.
                </h2>
              </>
            )}

            <dl
              className={`${
                standalone ? "" : "mt-8"
              } divide-y divide-[#E3E7E4] border-y border-[#E3E7E4]`}
            >
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#777F7D]">
                  Attività e referente
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#202827]">
                  {BUSINESS.name} · {BUSINESS.professional}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold text-[#777F7D]">
                  Telefono
                </dt>
                <dd className="mt-1">
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-2xl font-bold text-[#183D46] underline-offset-4 hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold text-[#777F7D]">Email</dt>
                <dd className="mt-1 break-all">
                  <a
                    href={BUSINESS.emailHref}
                    className="text-base font-medium text-[#202827] underline-offset-4 hover:text-[#183D46] hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold text-[#777F7D]">
                  Indirizzo e area operativa
                </dt>
                <dd className="mt-1 text-base font-medium text-[#202827]">
                  {BUSINESS.fullAddress}
                </dd>
                <dd className="mt-0.5 text-sm text-[#777F7D]">
                  {BUSINESS.areaServed}
                </dd>
              </div>
            </dl>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#183D46] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Chiama ora</span>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#202827]/20 bg-white px-5 py-3 text-sm font-semibold text-[#202827] transition-colors hover:border-[#183D46] hover:text-[#183D46]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Scrivi email</span>
              </a>
            </div>

            <div className="mt-3">
              <a
                href={BUSINESS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E3E7E4] bg-[#F0F2EF] px-5 py-2.5 text-sm font-semibold text-[#202827] transition-colors hover:border-[#183D46] hover:text-[#183D46]"
              >
                <span>Indicazioni stradali su Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 overflow-hidden rounded-xl border border-[#E3E7E4] bg-white">
              <iframe
                title="Mappa di Ferrara — zona Via dell'Indipendenza 37"
                src={BUSINESS.osmEmbedHref}
                loading="lazy"
                className="h-56 w-full border-0"
              />
            </div>
          </Reveal>

          {/* Right: 5-Field Accessible Request Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-[#E3E7E4] bg-white p-6 sm:p-10">
              <h2
                id="titolo-modulo"
                className="text-2xl font-bold text-[#202827]"
              >
                Modulo di richiesta informazioni
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#777F7D]">
                Compila i campi per preparare il testo della richiesta da
                inviare via email a {BUSINESS.email}, oppure chiama direttamente
                il {BUSINESS.phoneDisplay}.
              </p>

              <div aria-live="polite" className="mt-5">
                {prepared && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#183D46]/25 bg-[#FAFAF7] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#183D46]"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-bold text-[#202827]">
                          Messaggio pronto per l&apos;invio
                        </p>
                        <p className="mt-1.5 leading-relaxed text-[#777F7D]">
                          Grazie {values.nome}. Clicca qui sotto per aprire la
                          tua app di posta con il messaggio già compilato verso{" "}
                          <strong className="text-[#202827]">
                            {BUSINESS.email}
                          </strong>{" "}
                          (se vuoi allegare una fotografia del problema puoi
                          farlo direttamente nell&apos;email), oppure chiama il{" "}
                          <strong className="text-[#202827]">
                            {BUSINESS.phoneDisplay}
                          </strong>
                          .
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <a
                            href={mailtoUrl}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#183D46] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#285965]"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            <span>Apri e invia via email</span>
                          </a>
                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#183D46] bg-white px-4 py-2.5 text-sm font-semibold text-[#183D46] hover:bg-[#F0F2EF]"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            <span>Chiama {BUSINESS.phoneDisplay}</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium text-[#777F7D] hover:text-[#202827]"
                          >
                            Modifica
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {!prepared && (
                <form
                  ref={formRef}
                  aria-labelledby="titolo-modulo"
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                >
                  {/* Honeypot antispam hidden from humans & assistive tech */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="campo-website">Non compilare</label>
                    <input
                      id="campo-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => handleChange("website", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-nome"
                        className="text-sm font-semibold text-[#202827]"
                      >
                        Nome <span aria-hidden="true">*</span>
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
                        aria-invalid={
                          touched.nome && Boolean(errors.nome) ? true : undefined
                        }
                        aria-describedby={
                          touched.nome && errors.nome ? "errore-nome" : undefined
                        }
                        placeholder="Il tuo nome"
                        className="min-h-12 w-full rounded-lg border border-[#E3E7E4] bg-[#FAFAF7] px-3.5 py-2.5 text-[#202827] placeholder:text-[#777F7D]/60 aria-[invalid=true]:border-red-700"
                      />
                      {touched.nome && errors.nome && (
                        <p id="errore-nome" className="text-xs text-red-700">
                          {errors.nome}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-recapito"
                        className="text-sm font-semibold text-[#202827]"
                      >
                        Telefono o email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="campo-recapito"
                        name="recapito"
                        type="text"
                        required
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={values.recapito}
                        onChange={(e) =>
                          handleChange("recapito", e.target.value)
                        }
                        onBlur={() => handleBlur("recapito")}
                        aria-invalid={
                          touched.recapito && Boolean(errors.recapito)
                            ? true
                            : undefined
                        }
                        aria-describedby={
                          touched.recapito && errors.recapito
                            ? "errore-recapito"
                            : undefined
                        }
                        placeholder="Es. 333 123 4567"
                        className="min-h-12 w-full rounded-lg border border-[#E3E7E4] bg-[#FAFAF7] px-3.5 py-2.5 text-[#202827] placeholder:text-[#777F7D]/60 aria-[invalid=true]:border-red-700"
                      />
                      {touched.recapito && errors.recapito && (
                        <p id="errore-recapito" className="text-xs text-red-700">
                          {errors.recapito}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-localita"
                        className="text-sm font-semibold text-[#202827]"
                      >
                        Località <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="campo-localita"
                        name="localita"
                        type="text"
                        required
                        autoComplete="address-level2"
                        enterKeyHint="next"
                        value={values.localita}
                        onChange={(e) =>
                          handleChange("localita", e.target.value)
                        }
                        onBlur={() => handleBlur("localita")}
                        aria-invalid={
                          touched.localita && Boolean(errors.localita)
                            ? true
                            : undefined
                        }
                        aria-describedby={
                          touched.localita && errors.localita
                            ? "errore-localita"
                            : undefined
                        }
                        placeholder="Es. Ferrara, frazione o comune"
                        className="min-h-12 w-full rounded-lg border border-[#E3E7E4] bg-[#FAFAF7] px-3.5 py-2.5 text-[#202827] placeholder:text-[#777F7D]/60 aria-[invalid=true]:border-red-700"
                      />
                      {touched.localita && errors.localita && (
                        <p id="errore-localita" className="text-xs text-red-700">
                          {errors.localita}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="campo-servizio"
                        className="text-sm font-semibold text-[#202827]"
                      >
                        Tipo di intervento <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="campo-servizio"
                        name="servizio"
                        required
                        value={values.servizio}
                        onChange={(e) =>
                          handleChange("servizio", e.target.value)
                        }
                        onBlur={() => handleBlur("servizio")}
                        aria-invalid={
                          touched.servizio && Boolean(errors.servizio)
                            ? true
                            : undefined
                        }
                        aria-describedby={
                          touched.servizio && errors.servizio
                            ? "errore-servizio"
                            : undefined
                        }
                        className="min-h-12 w-full rounded-lg border border-[#E3E7E4] bg-[#FAFAF7] px-3.5 py-2.5 text-[#202827] aria-[invalid=true]:border-red-700"
                      >
                        <option value="">Seleziona...</option>
                        {SERVICE_CATEGORIES.map((service) => (
                          <option key={service.slug} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Altra richiesta">Altra richiesta</option>
                      </select>
                      {touched.servizio && errors.servizio && (
                        <p id="errore-servizio" className="text-xs text-red-700">
                          {errors.servizio}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campo-messaggio"
                      className="text-sm font-semibold text-[#202827]"
                    >
                      Descrizione del problema <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="campo-messaggio"
                      name="messaggio"
                      rows={4}
                      required
                      value={values.messaggio}
                      onChange={(e) =>
                        handleChange("messaggio", e.target.value)
                      }
                      onBlur={() => handleBlur("messaggio")}
                      aria-invalid={
                        touched.messaggio && Boolean(errors.messaggio)
                          ? true
                          : undefined
                      }
                      aria-describedby={
                        touched.messaggio && errors.messaggio
                          ? "errore-messaggio"
                          : undefined
                      }
                      placeholder="Descrivi brevemente il guasto o il lavoro da realizzare."
                      className="w-full rounded-lg border border-[#E3E7E4] bg-[#FAFAF7] px-3.5 py-3 text-[#202827] placeholder:text-[#777F7D]/60 aria-[invalid=true]:border-red-700"
                    />
                    {touched.messaggio && errors.messaggio && (
                      <p id="errore-messaggio" className="text-xs text-red-700">
                        {errors.messaggio}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-start gap-3">
                      <input
                        id="campo-privacy"
                        name="privacy"
                        type="checkbox"
                        required
                        checked={values.privacy}
                        onChange={(e) =>
                          handleChange("privacy", e.target.checked)
                        }
                        onBlur={() => handleBlur("privacy")}
                        aria-invalid={
                          touched.privacy && Boolean(errors.privacy)
                            ? true
                            : undefined
                        }
                        aria-describedby={
                          touched.privacy && errors.privacy
                            ? "errore-privacy"
                            : undefined
                        }
                        className="mt-1 h-4 w-4 shrink-0 rounded border-[#E3E7E4]"
                      />
                      <label
                        htmlFor="campo-privacy"
                        className="text-xs leading-relaxed text-[#777F7D]"
                      >
                        Ho letto l&apos;
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-[#183D46] underline underline-offset-2"
                        >
                          Informativa Privacy
                        </Link>{" "}
                        e desidero preparare il messaggio email verso{" "}
                        {BUSINESS.email}.
                      </label>
                    </div>
                    {touched.privacy && errors.privacy && (
                      <p
                        id="errore-privacy"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.privacy}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#183D46] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965] sm:w-auto"
                  >
                    Prepara richiesta email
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
