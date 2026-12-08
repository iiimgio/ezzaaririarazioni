"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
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
    if (digits.length < 7) return "Inserisci un numero di telefono valido.";
  }
  if (name === "servizio") {
    if (!String(value).trim()) return "Seleziona il servizio richiesto.";
  }
  if (name === "messaggio") {
    const text = String(value).trim();
    if (!text) return "Descrivi brevemente il problema.";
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
    Partial<Record<keyof FormValues, boolean>>
  >({});
  const [validatedPreview, setValidatedPreview] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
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

    setValidatedPreview(true);
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setValidatedPreview(false);
  };

  return (
    <section
      id="contatti"
      className={`bg-[#F7F7F3] ${
        standalone ? "py-14 sm:py-20" : "border-t border-[#D9DEDA] py-20 sm:py-28"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Verified Contacts + Map */}
          <Reveal className="lg:col-span-5">
            {!standalone && (
              <>
                <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
                  Contatti e sede
                </p>
                <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl">
                  Recapiti e indicazioni.
                </h2>
              </>
            )}

            <dl
              className={`${
                standalone ? "" : "mt-8"
              } divide-y divide-[#D9DEDA] border-y border-[#D9DEDA]`}
            >
              <div className="py-4">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                  Attività e referente
                </dt>
                <dd className="mt-1 text-base font-medium text-[#202725]">
                  {BUSINESS.name} · {BUSINESS.professional}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                  Telefono
                </dt>
                <dd className="mt-1">
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#244A48] underline-offset-4 hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                  Email (da riconfermare)
                </dt>
                <dd className="mt-1 break-all">
                  <a
                    href={BUSINESS.emailHref}
                    className="text-base text-[#202725] underline-offset-4 hover:text-[#244A48] hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                  Indirizzo e area operativa
                </dt>
                <dd className="mt-1 text-base text-[#202725]">
                  {BUSINESS.fullAddress}
                </dd>
                <dd className="mt-0.5 text-sm text-[#69716D]">
                  {BUSINESS.areaServed}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#244A48] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Chiama {BUSINESS.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 border border-[#202725]/25 bg-white px-5 py-3 text-sm font-medium text-[#202725] transition-colors hover:border-[#244A48] hover:text-[#244A48]"
              >
                <span>Indicazioni stradali</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Ferrara Map Embed (OpenStreetMap — no tracking cookies) */}
            <div className="mt-8 overflow-hidden border border-[#D9DEDA] bg-white">
              <iframe
                title="Mappa di Ferrara — zona Via dell'Indipendenza 37"
                src={BUSINESS.osmEmbedHref}
                loading="lazy"
                className="h-56 w-full border-0"
              />
            </div>
          </Reveal>

          {/* Right: Clean Demo-Safe Request Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-[#D9DEDA] bg-white p-6 sm:p-10">
              <h3
                id="titolo-modulo"
                className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725]"
              >
                Modulo di richiesta informazioni
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#69716D]">
                In questa anteprima il modulo non trasmette dati a servizi
                esterni: verrà attivato solo dopo configurazione e conferma del
                titolare.
              </p>

              <div aria-live="polite" className="mt-5">
                {validatedPreview && (
                  <div
                    role="status"
                    className="border border-[#244A48]/30 bg-[#F7F7F3] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#244A48]"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-medium text-[#202725]">
                          Compilazione verificata (invio non attivo in anteprima)
                        </p>
                        <p className="mt-1.5 leading-relaxed text-[#69716D]">
                          Grazie {values.nome}. In questa anteprima nessuna
                          richiesta viene inviata a server esterni. Per un
                          contatto reale chiama direttamente il{" "}
                          <strong className="text-[#202725]">
                            {BUSINESS.phoneDisplay}
                          </strong>
                          .
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex min-h-11 items-center gap-2 bg-[#244A48] px-4 py-2 text-xs font-medium text-white hover:bg-[#1B3937]"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Chiama {BUSINESS.phoneDisplay}</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex min-h-11 items-center border border-[#D9DEDA] bg-white px-4 py-2 text-xs font-medium text-[#202725] hover:border-[#244A48]"
                          >
                            Compila di nuovo
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {!validatedPreview && (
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
                        className="text-sm font-medium text-[#202725]"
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
                        className="min-h-12 w-full border border-[#D9DEDA] bg-[#F7F7F3]/50 px-3.5 py-2.5 text-[#202725] placeholder:text-[#69716D]/60 aria-[invalid=true]:border-red-700"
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
                        className="text-sm font-medium text-[#202725]"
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
                        onChange={(e) =>
                          handleChange("telefono", e.target.value)
                        }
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
                        className="min-h-12 w-full border border-[#D9DEDA] bg-[#F7F7F3]/50 px-3.5 py-2.5 text-[#202725] placeholder:text-[#69716D]/60 aria-[invalid=true]:border-red-700"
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
                      className="text-sm font-medium text-[#202725]"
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
                      className="min-h-12 w-full border border-[#D9DEDA] bg-[#F7F7F3]/50 px-3.5 py-2.5 text-[#202725] aria-[invalid=true]:border-red-700"
                    >
                      <option value="">Seleziona un servizio...</option>
                      {SERVICE_CATEGORIES.map((service) => (
                        <option key={service.id} value={service.title}>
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

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campo-messaggio"
                      className="text-sm font-medium text-[#202725]"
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
                      placeholder="Indica brevemente il guasto o il lavoro previsto e la zona di Ferrara."
                      className="w-full border border-[#D9DEDA] bg-[#F7F7F3]/50 px-3.5 py-3 text-[#202725] placeholder:text-[#69716D]/60 aria-[invalid=true]:border-red-700"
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
                        className="mt-1 h-4 w-4 shrink-0 border-[#D9DEDA]"
                      />
                      <label
                        htmlFor="campo-privacy"
                        className="text-xs leading-relaxed text-[#69716D]"
                      >
                        Ho letto l&apos;
                        <Link
                          href="/privacy-policy"
                          className="font-medium text-[#244A48] underline underline-offset-2"
                        >
                          Informativa Privacy
                        </Link>
                        . Nessun dato viene trasmesso in questa anteprima.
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
                    className="inline-flex min-h-12 w-full items-center justify-center bg-[#244A48] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937] sm:w-auto"
                  >
                    Verifica modulo (anteprima)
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
