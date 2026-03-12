export default function Categories() {
  const items = [
    {
      title: "Celulares",
      description: "Equipos de gama media y alta, sujetos a verificación de estado, serial y funcionamiento.",
    },
    {
      title: "Laptops",
      description: "Portátiles en buen estado, funcionales y con características comerciales verificables.",
    },
    {
      title: "Consolas",
      description: "Consolas en funcionamiento, con accesorios básicos y estado general aceptable.",
    },
    {
      title: "Oro",
      description: "Evaluación según kilataje, peso, pureza y autenticación presencial.",
    },
    {
      title: "Relojería",
      description: "Relojes sujetos a autenticación, referencia, estado físico y soporte disponible.",
    },
    {
      title: "Carros",
      description: "Vehículos de mediana a alta gama con revisión documental y evaluación especializada.",
    },
    {
      title: "Motos",
      description: "Motos de mediana a alta gama, sujetas a validación técnica y documental.",
    },
    {
      title: "Otros",
      description: "Recibimos otros bienes según criterio del tasador y viabilidad comercial.",
    },
  ];

  return (
    <section id="categorias" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Qué recibimos
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Bienes que podemos recibir como garantía
          </h2>
          <p className="mt-3 text-slate-600">
            En Toco evaluamos diferentes categorías de bienes con criterios de
            autenticidad, estado, demanda y viabilidad comercial.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}