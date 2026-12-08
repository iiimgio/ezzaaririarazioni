"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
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
    if (!text) return "Inserisci un recapito telefonico.";
    const digits = text.replace(/\D/g, "");
    if (digits.length < 7) {
      return "Inserisci un numero di telefono valido.";
    }
  }
  if (name === "servizio") {
    if (!String(value).trim()) {
      return "Seleziona il servizio richiesto.";
    }
  }
  if (name === "messaggio") {
    const text = String(value).trim();
    if (!text) return "Descrivi brevemente il problema.";
    if (text.length < 10) {
      return "Aggiungi qualche dettaglio in più (almeno 10 caratteri).";
    }
  }
  if (name === "privacy") {
    if (!value) {
      return "Conferma la presa visione dell'informativa privacy.";
    }
  }
  return undefined;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormValues, boolean>>
  >({});
  const [readyToSend, setReadyToSend] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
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

    setReadyToSend(true);
  };

  const mailtoLink = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Richiesta preventivo — ${values.servizio}`
  )}&body=${encodeURIComponent(
    `Nome: ${values.nome}\nTelefono: ${values.telefono}\nServizio: ${values.servizio}\n\nDescrizione:\n${values.messaggio}`
  )}`;

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setReadyToSend(false);
  };

  return (
    <section
      id="contatti"
      className="border-t border-[#E8ECEB] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
            Contatti
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#202729] sm:text-4xl">
            Chiama o richiedi un preventivo.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202729]/75">
            Per parlare direttamente con {BUSINESS.professional}, usa il numero
            telefonico qui sotto oppure invia una richiesta tramite il modulo.
          </p>

          <dl className="mt-10 divide-y divide-[#E8ECEB] border-y border-[#E8ECEB]">
            <div className="py-5">
              <dt className="text-xs font-medium tracking-[0.1em] text-[#202729]/55 uppercase">
                Telefono
              </dt>
              <dd className="mt-1.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="font-[family-name:var(--font-jakarta)] text-2xl font-semibold text-[#173C43] underline-offset-4 hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-xs font-medium tracking-[0.1em] text-[#202729]/55 uppercase">
                Indirizzo
              </dt>
              <dd className="mt-1.5 text-base font-medium text-[#202729]">
                {BUSINESS.fullAddress}
              </dd>
              <dd className="mt-0.5 text-sm text-[#202729]/65">
                Area operativa: {BUSINESS.areaServed}
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-xs font-medium tracking-[0.1em] text-[#202729]/55 uppercase">
                Email
              </dt>
              <dd className="mt-1.5 break-all">
                <a
                  href={BUSINESS.emailHref}
                  className="text-base font-medium text-[#202729] underline-offset-4 hover:text-[#173C43] hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#173C43] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#102D33]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama ora</span>
            </a>

            <a
              href={BUSINESS.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 border border-[#202729]/20 px-5 py-3 text-sm font-medium text-[#202729] transition-colors hover:border-[#173C43] hover:text-[#173C43]"
            >
              <span>Indicazioni stradali</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="bg-[#F7F7F4] p-6 sm:p-10">
            <h3
              id="titolo-modulo"
              className="text-xl font-semibold text-[#202729]"
            >
              Richiesta informazioni
            </h3>
            <p className="mt-1.5 text-sm text-[#202729]/70">
              Compila i campi per preparare la richiesta o chiamaci direttamente
              al {BUSINESS.phoneDisplay}.
            </p>

            <div aria-live="polite" className="mt-5">
              {readyToSend && (
                <div
                  role="status"
                  className="border border-[#173C43]/25 bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#173C43]"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <p className="font-semibold text-[#202729]">
                        Richiesta pronta per l&apos;invio
                      </p>
                      <p className="mt-1.5 leading-relaxed text-[#202729]/80">
                        Grazie {values.nome}. Invia il messaggio già compilato
                        via email oppure chiama direttamente{" "}
                        <strong>{BUSINESS.name}</strong> al{" "}
                        <strong>{BUSINESS.phoneDisplay}</strong>.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={mailtoLink}
                          className="inline-flex min-h-11 items-center gap-2 bg-[#173C43] px-4 py-2 text-xs font-medium text-white hover:bg-[#102D33]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Invia via email</span>
                        </a>
                        <a
                          href={BUSINESS.phoneHref}
                          className="inline-flex min-h-11 items-center gap-2 border border-[#173C43] px-4 py-2 text-xs font-medium text-[#173C43] hover:bg-[#173C43] hover:text-white"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Chiama {BUSINESS.phoneDisplay}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex min-h-11 items-center px-3 py-2 text-xs font-medium text-[#202729]/70 hover:text-[#202729]"
                        >
                          Modifica
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!readyToSend && (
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
                      className="text-sm font-medium text-[#202729]"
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
                      className="min-h-12 w-full border border-[#202729]/20 bg-white px-3.5 py-2.5 text-[#202729] placeholder:text-[#202729]/40 aria-[invalid=true]:border-red-700"
                    />
                    {touched.nome && errors.nome && (
                      <p id="errore-nome" className="text-xs text-red-700">
                        {errors.nome}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campo-telefono"
                      className="text-sm font-medium text-[#202729]"
                    >
                      Telefono <span aria-hidden="true">*</span>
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
                        touched.telefono && Boolean(errors.telefono)
                          ? true
                          : undefined
                      }
                      aria-describedby={
                        touched.telefono && errors.telefono
                          ? "errore-telefono"
                          : undefined
                      }
                      placeholder="Numero di telefono"
                      className="min-h-12 w-full border border-[#202729]/20 bg-white px-3.5 py-2.5 text-[#202729] placeholder:text-[#202729]/40 aria-[invalid=true]:border-red-700"
                    />
                    {touched.telefono && errors.telefono && (
                      <p id="errore-telefono" className="text-xs text-red-700">
                        {errors.telefono}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="campo-servizio"
                    className="text-sm font-medium text-[#202729]"
                  >
                    Servizio richiesto <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="campo-servizio"
                    name="servizio"
                    required
                    value={values.servizio}
                    onChange={(e) => handleChange("servizio", e.target.value)}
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
                    className="min-h-12 w-full border border-[#202729]/20 bg-white px-3.5 py-2.5 text-[#202729] aria-[invalid=true]:border-red-700"
                  >
                    <option value="">Seleziona un servizio...</option>
                    {PUBLISHED_SERVICES_LIST.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {touched.servizio && errors.servizio && (
                    <p id="errore-servizio" className="text-xs text-red-700">
                      {errors.servizio}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="campo-messaggio"
                    className="text-sm font-medium text-[#202729]"
                  >
                    Descrizione del problema <span aria-hidden="true">*</span>
                  </label>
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
                        ? "errore-messaggio"
                        : undefined
                    }
                    placeholder="Indica brevemente il lavoro richiesto e la zona di Ferrara."
                    className="w-full border border-[#202729]/20 bg-white px-3.5 py-3 text-[#202729] placeholder:text-[#202729]/40 aria-[invalid=true]:border-red-700"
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
                      onChange={(e) => handleChange("privacy", e.target.checked)}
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
                      className="mt-1 h-4 w-4 shrink-0 border-[#202729]/30"
                    />
                    <label
                      htmlFor="campo-privacy"
                      className="text-xs leading-relaxed text-[#202729]/75"
                    >
                      Ho preso visione dell&apos;
                      <Link
                        href="/privacy-policy"
                        className="font-medium text-[#173C43] underline underline-offset-2"
                      >
                        Informativa Privacy
                      </Link>
                      .
                    </label>
                  </div>
                  {touched.privacy && errors.privacy && (
                    <p id="errore-privacy" className="mt-1.5 text-xs text-red-700">
                      {errors.privacy}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center bg-[#173C43] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#102D33] sm:w-auto"
                >
                  Invia richiesta
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
