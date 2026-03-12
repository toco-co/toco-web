export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Cotiza tu bien",
      description:
        "Completa tu solicitud con la información básica del bien que quieres dejar como garantía.",
    },
    {
      number: "02",
      title: "Recibimos y evaluamos",
      description:
        "Nuestro equipo valida autenticidad, estado, documentación y viabilidad comercial.",
    },
    {
      number: "03",
      title: "Te hacemos una oferta",
      description:
        "Si el bien aplica, te presentamos una oferta clara, transparente y sin letra pequeña.",
    },
    {
      number: "04",
      title: "Recibes liquidez",
      description:
        "Una vez aceptada la oferta, avanzamos con el proceso para que obtengas liquidez rápida.",
    },
  ];

  return (
    <section id="como-funciona" className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Cómo funciona
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Un proceso simple, claro y seguro
          </h2>
          <p className="mt-3 text-slate-600">
            Diseñamos una experiencia fácil para que puedas obtener liquidez con
            respaldo real y acompañamiento humano.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <div className="text-sm font-bold text-slate-400">
                {step.number}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}