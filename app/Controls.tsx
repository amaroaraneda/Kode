"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribe(listener: () => void) {
  window.addEventListener("modechange", listener);
  return () => window.removeEventListener("modechange", listener);
}
function readNight() {
  return document.documentElement.classList.contains("night");
}
export function Navigation({ en }: { en: boolean }) {
  const [open, toggle] = useState(false);
  const night = useSyncExternalStore(subscribe, readNight, () => false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let saved = false;
    try {
      saved = localStorage.getItem("amaro-mode") === "night";
    } catch {
      /* Storage is optional. */
    }
    document.documentElement.classList.toggle("night", saved);
    window.dispatchEvent(new Event("modechange"));
    const close = () => toggle(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  return (
    <div
      className="navigation"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          btn.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <button
        className="menu"
        ref={btn}
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? (en ? "Close ×" : "Cerrar ×") : en ? "Menu ☰" : "Menú ☰"}
      </button>
      <nav
        id="nav"
        className={open ? "open" : ""}
        onClick={() => toggle(false)}
      >
        <a href="#experiencia">{en ? "Experience" : "Experiencia"}</a>
        <a href="#protego">Protego</a>
        <a href="#proyectos">{en ? "Projects" : "Proyectos"}</a>
        <a href="#tecnologias">{en ? "Skills" : "Tecnologías"}</a>
        <a href="#perfil">{en ? "About" : "Perfil"}</a>
        <a className="mobile" href="#contacto">
          {en ? "Contact" : "Contacto"}
        </a>
      </nav>
      <a
        className="cvTop"
        href={en ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda-EN.pdf" : (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda.pdf"}
        download
      >
        {en ? "Resume" : "CV"} ↓
      </a>
      <a
        className="lang"
        href={en ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" : (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/en"}
        hrefLang={en ? "es" : "en"}
        aria-label={en ? "ES · Español" : "EN · English"}
      >
        {en ? "ES" : "EN"}
      </a>
      <button
        className="theme"
        aria-label={en ? "Dark mode" : "Modo nocturno"}
        title={en ? "Dark mode" : "Modo nocturno"}
        aria-pressed={night}
        onClick={() => {
          document.documentElement.classList.toggle("night", !night);
          window.dispatchEvent(new Event("modechange"));
          try {
            localStorage.setItem("amaro-mode", night ? "day" : "night");
          } catch {
            /* Use current tab only. */
          }
        }}
      >
        {night ? "☀" : "☾"}
      </button>
    </div>
  );
}

type Slide = [string, string];
export function Gallery({
  en,
  name,
  slides,
  featured = false,
}: {
  name: string;
  en: boolean;
  slides: Slide[];
  featured?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pos, set] = useState(0);
  const touch = useRef(0);
  const move = (by: number) =>
    set((i) => (i + by + slides.length) % slides.length);
  function show(index: number) {
    set(index);
    dialog.current?.showModal();
  }
  return (
    <>
      <div className={featured ? "devices" : "capture"}>
        {slides.slice(0, featured ? 2 : 1).map(([id, alt], i) => (
          <button
            key={id}
            onClick={() => show(i)}
            aria-label={(en ? "Enlarge " : "Ampliar ") + alt}
          >
            <Image
              src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/casos/" + id + ".webp"}
              alt={alt}
              width={i ? 390 : 1440}
              height={i ? 844 : 930}
              unoptimized
            />
          </button>
        ))}
      </div>
      <button className="galleryLink" onClick={() => show(0)}>
        {en ? "Gallery" : "Ver galería"} ({slides.length}) ↗
      </button>
      <dialog
        ref={dialog}
        aria-label={name}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="viewer">
          <div>
            <strong>{name}</strong>
            <button
              onClick={() => dialog.current?.close()}
              aria-label={en ? "Close gallery" : "Cerrar galería"}
            >
              {en ? "Close" : "Cerrar"} ×
            </button>
          </div>
          <div
            className="frame"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
            }}
          >
            <Image
              unoptimized
              src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/casos/" + slides[pos][0] + ".webp"}
              alt={slides[pos][1]}
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
          <div>
            <button
              aria-label={en ? "Previous" : "Anterior"}
              onClick={() => move(-1)}
            >
              ←
            </button>
            <span aria-live="polite">
              {pos + 1} / {slides.length} · {slides[pos][1]}
            </span>
            <button
              aria-label={en ? "Next" : "Siguiente"}
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      if (ref.current)
        ref.current.style.transform =
          "scaleX(" +
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight) +
          ")";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);
  return <div ref={ref} className="progress" aria-hidden="true" />;
}

