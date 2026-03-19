import type { ReactNode } from "react";

type Tone = "blue" | "indigo" | "violet" | "amber" | "slate";

type CategoryItem = {
  title: string;
  description: string;
  tone: Tone;
  icon: ReactNode;
};

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M10 5.5h4" />
      <circle cx="12" cy="18.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LaptopIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="5" y="4" width="14" height="10" rx="1.5" />
      <path d="M3 18h18" />
      <path d="M8.5 18l.7 2h5.6l.7-2" />
    </svg>
  );
}

function ConsoleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M7.5 9.5h9a4 4 0 0 1 3.9 4.8l-.3 1.4a2.2 2.2 0 0 1-3.7 1.1l-1.8-1.7H9.4l-1.8 1.7a2.2 2.2 0 0 1-3.7-1.1l-.3-1.4A4 4 0 0 1 7.5 9.5Z" />
      <path d="M8.2 12.3v2.8" />
      <path d="M6.8 13.7H9.6" />
      <circle cx="15.8" cy="13" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="17.6" cy="14.8" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GoldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 3.8v2.1M12 18.1v2.1M20.2 12h-2.1M5.9 12H3.8" />
    </svg>
  );
}

function WatchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M9.4 2.8h5.2l1 2.7H8.4l1-2.7Z" />
      <path d="M8.4 18.5h7.2l-1 2.7H9.4l-1-2.7Z" />
      <circle cx="12" cy="12" r="5.8" />
      <path d="M12 9v3l2 1.2" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M5.5 15.5 6.8 10a2 2 0 0 1 1.9-1.5h6.6a2 2 0 0 1 1.9 1.5l1.3 5.5" />
      <path d="M4.5 15.5h15a1.5 1.5 0 0 1 1.5 1.5v1h-2v2h-2v-2H7v2H5v-2H3v-1a1.5 1.5 0 0 1 1.5-1.5Z" />
      <circle cx="7.5" cy="16.8" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="16.8" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MotoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="6.5" cy="16.5" r="2.5" />
      <circle cx="17.5" cy="16.5" r="2.5" />
      <path d="M9 16.5h3l2-4h2.5" />
      <path d="M13 12.5 11 9h-2" />
      <path d="M14 12.5h2.5l1.5 2" />
    </svg>
  );
}

function CryptoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="6.5" />
      <path d="M10.2 9.3h2.4a1.5 1.5 0 1 1 0 3h-2.4v-3Zm0 3h2.8a1.5 1.5 0 1 1 0 3h-2.8v-3Z" />
      <path d="M11.2 7.8v8.4M13 7.8v8.4" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cat-icon-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M4.5 7.5 12 4l7.5 3.5L12 11 4.5 7.5Z" />
      <path d="M4.5 7.5V16.5L12 20l7.5-3.5V7.5" />
      <path d="M12 11v9" />
    </svg>
  );
}

export default function Categories() {
  const items: CategoryItem[] = [
    {
      title: "Celulares",
      description:
        "Equipos de gama media y alta con validación de estado, serial y funcionamiento.",
      tone: "blue",
      icon: <PhoneIcon />,
    },
    {
      title: "Laptops",
      description:
        "Portátiles funcionales con especificaciones verificables y buena salida comercial.",
      tone: "indigo",
      icon: <LaptopIcon />,
    },
    {
      title: "Consolas",
      description:
        "Consolas en buen estado, con accesorios esenciales y revisión operativa.",
      tone: "violet",
      icon: <ConsoleIcon />,
    },
    {
      title: "Oro",
      description:
        "Evaluación según kilataje, pureza, peso y autenticación presencial.",
      tone: "amber",
      icon: <GoldIcon />,
    },
    {
      title: "Relojería",
      description:
        "Relojes sujetos a autenticación, referencia, conservación y respaldo disponible.",
      tone: "slate",
      icon: <WatchIcon />,
    },
    {
      title: "Carros",
      description:
        "Vehículos de mediana y alta gama con evaluación documental y comercial.",
      tone: "blue",
      icon: <CarIcon />,
    },
    {
      title: "Motos",
      description:
        "Motos con validación técnica, documental y revisión de viabilidad.",
      tone: "indigo",
      icon: <MotoIcon />,
    },
    {
      title: "CriptoActivos",
      description:
        "Evaluación inicial según tipo de activo, cantidad, red, custodia y viabilidad operativa.",
      tone: "violet",
      icon: <CryptoIcon />,
    },
    {
      title: "Otros",
      description:
        "Recibimos otras categorías según criterio del tasador y viabilidad comercial.",
      tone: "slate",
      icon: <BoxIcon />,
    },
  ];

  return (
    <section id="categorias" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Qué recibimos
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Bienes y activos que podemos recibir en evaluación
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            En Toco revisamos cada categoría con criterios de autenticidad,
            estado, demanda, custodia y viabilidad comercial, para ofrecer una
            respuesta clara y profesional.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className={`cat-card cat-${item.tone}`}>
              <div className="cat-topline" />
              <div className="cat-icon-wrap">{item.icon}</div>

              <div className="cat-body">
                <h3 className="cat-title">{item.title}</h3>
                <p className="cat-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}