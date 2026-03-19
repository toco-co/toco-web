"use client";

import { useState } from "react";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzNk4KO_p1qQq28MRqAyYX4wdqdj4ndry4BbHFf0dqlbCEPfrguvHrLvdprD-wpH7dEJw/exec";

type FormState = {
  nombre: string;
  celular: string;
  email: string;
  categoria: string;
  descripcion: string;

  marca: string;
  modelo: string;
  anio: string;
  referencia: string;
  tipoOro: string;
  peso: string;

  capacidad: string;
  estadoGeneral: string;
  tieneAccesorios: string;
  procesador: string;
  ram: string;
  almacenamiento: string;
  numeroControles: string;

  nombreCripto: string;
  cantidadCripto: string;
  redCripto: string;
  custodiaCripto: string;
  valorAproximadoCripto: string;
};

const initialForm: FormState = {
  nombre: "",
  celular: "",
  email: "",
  categoria: "",
  descripcion: "",

  marca: "",
  modelo: "",
  anio: "",
  referencia: "",
  tipoOro: "",
  peso: "",

  capacidad: "",
  estadoGeneral: "",
  tieneAccesorios: "",
  procesador: "",
  ram: "",
  almacenamiento: "",
  numeroControles: "",

  nombreCripto: "",
  cantidadCripto: "",
  redCripto: "",
  custodiaCripto: "",
  valorAproximadoCripto: "",
};

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function buildExtraFields() {
    if (form.categoria === "Carro" || form.categoria === "Moto") {
      return `
Marca: ${form.marca}
Modelo: ${form.modelo}
Año: ${form.anio}
      `.trim();
    }

    if (form.categoria === "Relojería") {
      return `
Marca: ${form.marca}
Referencia: ${form.referencia}
      `.trim();
    }

    if (form.categoria === "Oro") {
      return `
Tipo de oro: ${form.tipoOro}
Peso aproximado: ${form.peso}
      `.trim();
    }

    if (form.categoria === "Celular") {
      return `
Marca: ${form.marca}
Modelo: ${form.modelo}
Capacidad: ${form.capacidad}
Estado general: ${form.estadoGeneral}
¿Tiene caja/cargador?: ${form.tieneAccesorios}
      `.trim();
    }

    if (form.categoria === "Laptop") {
      return `
Marca: ${form.marca}
Modelo: ${form.modelo}
Procesador: ${form.procesador}
RAM: ${form.ram}
Almacenamiento: ${form.almacenamiento}
Estado general: ${form.estadoGeneral}
      `.trim();
    }

    if (form.categoria === "Consola") {
      return `
Marca: ${form.marca}
Modelo: ${form.modelo}
Capacidad: ${form.capacidad}
Número de controles: ${form.numeroControles}
Estado general: ${form.estadoGeneral}
      `.trim();
    }

    if (form.categoria === "CriptoActivos") {
      return `
Criptoactivo: ${form.nombreCripto}
Cantidad: ${form.cantidadCripto}
Red / Blockchain: ${form.redCripto}
Custodia: ${form.custodiaCripto}
Valor aproximado: ${form.valorAproximadoCripto}
      `.trim();
    }

    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const extra = buildExtraFields();

    const detalles = `
${extra ? extra : ""}
Descripción: ${form.descripcion}
    `.trim();

    const data = {
      nombre: form.nombre,
      celular: form.celular,
      email: form.email,
      categoria: form.categoria,
      detalles,
    };

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Error guardando lead en Google Sheets:", error);
    } finally {
      setIsSubmitting(false);
    }

    const mensaje = `
Hola Toco, quiero solicitar una evaluación.

Nombre: ${form.nombre}
Celular: ${form.celular}
Correo: ${form.email}
Tipo de bien: ${form.categoria}

${detalles}
    `.trim();

    const url = `https://wa.me/573143568519?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  }

  const isVehiculo = form.categoria === "Carro" || form.categoria === "Moto";
  const isReloj = form.categoria === "Relojería";
  const isOro = form.categoria === "Oro";
  const isCelular = form.categoria === "Celular";
  const isLaptop = form.categoria === "Laptop";
  const isConsola = form.categoria === "Consola";
  const isCripto = form.categoria === "CriptoActivos";

  return (
    <section id="cotizar" className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Solicita tu evaluación
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Cuéntanos qué bien quieres dejar como garantía
          </h2>
          <p className="mt-3 text-slate-600">
            Completa la información y nuestro equipo revisará tu caso para darte
            una respuesta inicial.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Nombre completo
              </label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Tu nombre"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Celular
              </label>
              <input
                type="tel"
                name="celular"
                value={form.celular}
                onChange={handleChange}
                placeholder="Tu número"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="tucorreo@email.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Tipo de bien
              </label>
              <select
                name="categoria"
                value={form.categoria}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                required
              >
                <option value="">Selecciona una opción</option>
                <option value="Celular">Celular</option>
                <option value="Laptop">Laptop</option>
                <option value="Consola">Consola</option>
                <option value="Oro">Oro</option>
                <option value="Relojería">Relojería</option>
                <option value="Carro">Carro</option>
                <option value="Moto">Moto</option>
                <option value="CriptoActivos">CriptoActivos</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
          </div>

          {isVehiculo && (
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca
                </label>
                <input
                  type="text"
                  name="marca"
                  value={form.marca}
                  onChange={handleChange}
                  placeholder="Ej: Mazda"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Modelo
                </label>
                <input
                  type="text"
                  name="modelo"
                  value={form.modelo}
                  onChange={handleChange}
                  placeholder="Ej: CX-5"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Año
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  name="anio"
                  value={form.anio}
                  onChange={handleChange}
                  placeholder="Ej: 2022"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isReloj && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca
                </label>
                <input
                  type="text"
                  name="marca"
                  value={form.marca}
                  onChange={handleChange}
                  placeholder="Ej: Rolex"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Referencia
                </label>
                <input
                  type="text"
                  name="referencia"
                  value={form.referencia}
                  onChange={handleChange}
                  placeholder="Ej: Submariner Date"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isOro && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Tipo de oro
                </label>
                <input
                  type="text"
                  name="tipoOro"
                  value={form.tipoOro}
                  onChange={handleChange}
                  placeholder="Ej: 18K"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Peso aproximado
                </label>
                <input
                  type="text"
                  name="peso"
                  value={form.peso}
                  onChange={handleChange}
                  placeholder="Ej: 25 gramos"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isCelular && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca
                </label>
                <input
                  type="text"
                  name="marca"
                  value={form.marca}
                  onChange={handleChange}
                  placeholder="Ej: Apple"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Modelo
                </label>
                <input
                  type="text"
                  name="modelo"
                  value={form.modelo}
                  onChange={handleChange}
                  placeholder="Ej: iPhone 14 Pro"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Capacidad
                </label>
                <input
                  type="text"
                  name="capacidad"
                  value={form.capacidad}
                  onChange={handleChange}
                  placeholder="Ej: 256 GB"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estado general
                </label>
                <input
                  type="text"
                  name="estadoGeneral"
                  value={form.estadoGeneral}
                  onChange={handleChange}
                  placeholder="Ej: Muy bueno"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  ¿Tiene caja y cargador?
                </label>
                <input
                  type="text"
                  name="tieneAccesorios"
                  value={form.tieneAccesorios}
                  onChange={handleChange}
                  placeholder="Ej: Sí, ambos / Solo cargador / Ninguno"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isLaptop && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca
                </label>
                <input
                  type="text"
                  name="marca"
                  value={form.marca}
                  onChange={handleChange}
                  placeholder="Ej: Lenovo"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Modelo
                </label>
                <input
                  type="text"
                  name="modelo"
                  value={form.modelo}
                  onChange={handleChange}
                  placeholder="Ej: ThinkPad X1"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Procesador
                </label>
                <input
                  type="text"
                  name="procesador"
                  value={form.procesador}
                  onChange={handleChange}
                  placeholder="Ej: Intel i7"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  RAM
                </label>
                <input
                  type="text"
                  name="ram"
                  value={form.ram}
                  onChange={handleChange}
                  placeholder="Ej: 16 GB"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Almacenamiento
                </label>
                <input
                  type="text"
                  name="almacenamiento"
                  value={form.almacenamiento}
                  onChange={handleChange}
                  placeholder="Ej: SSD 512 GB"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estado general
                </label>
                <input
                  type="text"
                  name="estadoGeneral"
                  value={form.estadoGeneral}
                  onChange={handleChange}
                  placeholder="Ej: Excelente"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isConsola && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca
                </label>
                <input
                  type="text"
                  name="marca"
                  value={form.marca}
                  onChange={handleChange}
                  placeholder="Ej: Sony"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Modelo
                </label>
                <input
                  type="text"
                  name="modelo"
                  value={form.modelo}
                  onChange={handleChange}
                  placeholder="Ej: PlayStation 5"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Capacidad
                </label>
                <input
                  type="text"
                  name="capacidad"
                  value={form.capacidad}
                  onChange={handleChange}
                  placeholder="Ej: 825 GB"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Número de controles
                </label>
                <input
                  type="text"
                  name="numeroControles"
                  value={form.numeroControles}
                  onChange={handleChange}
                  placeholder="Ej: 2"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estado general
                </label>
                <input
                  type="text"
                  name="estadoGeneral"
                  value={form.estadoGeneral}
                  onChange={handleChange}
                  placeholder="Ej: Muy buen estado"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          {isCripto && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Nombre de cripto
                </label>
                <input
                  type="text"
                  name="nombreCripto"
                  value={form.nombreCripto}
                  onChange={handleChange}
                  placeholder="Ej: BTC / ETH / USDT"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Cantidad
                </label>
                <input
                  type="text"
                  name="cantidadCripto"
                  value={form.cantidadCripto}
                  onChange={handleChange}
                  placeholder="Ej: 0.45 BTC"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Red / Blockchain
                </label>
                <input
                  type="text"
                  name="redCripto"
                  value={form.redCripto}
                  onChange={handleChange}
                  placeholder="Ej: Bitcoin / Ethereum / Tron"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Custodia
                </label>
                <input
                  type="text"
                  name="custodiaCripto"
                  value={form.custodiaCripto}
                  onChange={handleChange}
                  placeholder="Ej: Binance / Metamask / Ledger"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Valor aproximado
                </label>
                <input
                  type="text"
                  name="valorAproximadoCripto"
                  value={form.valorAproximadoCripto}
                  onChange={handleChange}
                  placeholder="Ej: USD 12,000 / COP 48 millones"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
                  required
                />
              </div>
            </div>
          )}

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Descripción del bien
            </label>
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Describe el estado, detalles y cualquier información relevante."
              rows={5}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
              required
            />
          </div>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-500">
              Al enviar este formulario, aceptas ser contactado por Toco para
              evaluar tu solicitud.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Enviando..." : "Enviar solicitud"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}