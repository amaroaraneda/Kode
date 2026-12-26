"use client";
import { useState } from "react";
import Image from "next/image";
export function Architecture({ en }: { en: boolean }) {
  const [selected, set] = useState(2);
  const nodes = [
    [
      "react",
      en ? "Web panel" : "Panel web",
      "React · Vite",
      en
        ? "Administrators assign work, configure checklists and review completed requests."
        : "Administración asigna trabajos, configura listas y revisa los resultados.",
    ],
    [
      "expo",
      en ? "Field app" : "App móvil",
      "React Native · Expo",
      en
        ? "Employees report issues, attach photos and submit completed checklists."
        : "El personal informa fallas, adjunta fotos y envía las listas completadas.",
    ],
    [
      "nestjs",
      "API REST",
      "NestJS · Node.js",
      en
        ? "The API checks permissions and coordinates the 32 endpoints used by both clients, including the health check."
        : "La API verifica permisos y reúne 32 endpoints, incluido el de estado del servicio.",
    ],
    [
      "jsonwebtokens",
      en ? "Identity" : "Identidad",
      "Microsoft Entra ID",
      en
        ? "The API verifies the signature and claims of the corporate access token before resolving the local user."
        : "La API comprueba la firma y los datos del token corporativo antes de identificar al usuario local.",
    ],
    [
      "postgresql",
      en ? "Data" : "Datos",
      "Prisma · PostgreSQL",
      en
        ? "Fifteen models cover requests, assignments, results and other operational records."
        : "Los 15 modelos incluyen solicitudes, asignaciones y resultados de cada intervención.",
    ],
    [
      "files",
      en ? "Photos" : "Fotos",
      "HTTP · JPEG",
      en
        ? "A separate storage service validates image format and size before writing the file."
        : "Un servicio de almacenamiento independiente valida el formato y el tamaño antes de guardar el archivo.",
    ],
  ];
  function node(i: number) {
    const [icon, name, tech] = nodes[i];
    return (
      <button key={i} aria-pressed={i === selected} onClick={() => set(i)}>
        <Image width={24} height={24} src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/icons/" + icon + ".svg"} alt="" />
        <strong>{name}</strong>
        <span>{tech}</span>
      </button>
    );
  }
  return (
    <div className="diagram">
      <small>{en ? "Choose a component" : "Selecciona un componente"}</small>
      <div>
        {node(0)}
        {node(1)}
      </div>
      <svg viewBox="0 0 300 20" aria-hidden="true">
        <path d="M75 0V10H225V0 M150 10V20" />
      </svg>
      <div>{node(2)}</div>
      <svg viewBox="0 0 300 20" aria-hidden="true">
        <path d="M150 0V20M50 20V10H250V20" />
      </svg>
      <div>{[3, 4, 5].map(node)}</div>
      <p aria-live="polite">
        <strong>{nodes[selected][1]} · </strong>
        {nodes[selected][3]}
      </p>
    </div>
  );
}
