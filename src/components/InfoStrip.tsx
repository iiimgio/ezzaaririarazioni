export function InfoStrip() {
  const items = [
    { label: "Area operativa", value: "Ferrara e dintorni" },
    { label: "Rapporto", value: "Contatto diretto" },
    { label: "Ambito", value: "Interventi per casa e bagno" },
  ];

  return (
    <section
      aria-label="Informazioni principali"
      className="border-b border-[#D9DEDA] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#D9DEDA] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item) => (
            <div
              key={item.value}
              className="flex flex-col py-5 sm:px-6 sm:py-6 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                {item.label}
              </span>
              <span className="mt-1 font-[family-name:var(--font-fraunces)] text-lg font-medium text-[#202725]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
