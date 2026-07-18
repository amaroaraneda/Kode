"use client";

import { FormEvent } from "react";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const nombre = String(form.get("nombre") ?? "").trim();
    const correo = String(form.get("correo") ?? "").trim();
    const tipo = String(form.get("tipo") ?? "").trim();
    const mensaje = String(form.get("mensaje") ?? "").trim();
    const subject = `Nueva consulta — ${tipo || "Proyecto digital"}`;
    const body = [
      `Hola Amaro, soy ${nombre}.`,
      "",
      `Tipo de proyecto: ${tipo}`,
      `Correo de contacto: ${correo}`,
      "",
      mensaje,
    ].join("\n");

    window.location.href = `mailto:kode.servicios@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          <span>Nombre</span>
          <input name="nombre" type="text" autoComplete="name" required placeholder="Tu nombre" />
        </label>
        <label>
          <span>Correo</span>
          <input name="correo" type="email" autoComplete="email" required placeholder="tu@correo.com" />
        </label>
      </div>

      <label>
        <span>¿Qué necesitas?</span>
        <select name="tipo" defaultValue="" required>
          <option value="" disabled>Selecciona una opción</option>
          <option value="Sitio web">Sitio web</option>
          <option value="Aplicación web">Aplicación web</option>
          <option value="Apoyo para un equipo">Apoyo para un equipo</option>
          <option value="Otro proyecto digital">Otro proyecto digital</option>
        </select>
      </label>

      <label>
        <span>Cuéntame brevemente</span>
        <textarea
          name="mensaje"
          required
          rows={5}
          placeholder="Objetivo, alcance o idea general del proyecto..."
        />
      </label>

      <button type="submit">
        Preparar mensaje <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Se abrirá tu aplicación de correo con el mensaje preparado.</p>
    </form>
  );
}
