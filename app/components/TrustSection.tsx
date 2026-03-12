export default function TrustSection() {
  const items = [
    {
      title: "Transparencia",
      description:
        "Te presentamos condiciones claras, proceso visible y evaluación sin letra pequeña.",
    },
    {
      title: "Seguridad",
      description:
        "Cada bien pasa por verificación, registro y un proceso de custodia controlado.",
    },
    {
      title: "Criterio profesional",
      description:
        "Evaluamos cada caso con enfoque técnico, comercial y de riesgo.",
    },
    {
      title: "Atención humana",
      description:
        "No estás solo en el proceso. Te acompañamos de principio a fin.",
    },
  ];

  return (
    <section className="bg-slate-900 py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Por qué Toco
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Liquidez con respaldo, criterio y confianza
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              En Toco buscamos que el proceso sea claro, profesional y seguro.
              Evaluamos cada bien con responsabilidad para ofrecer una solución
              seria, útil y alineada con la realidad del cliente.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-700 bg-slate-800 p-6"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}