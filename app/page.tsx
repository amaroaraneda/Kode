import Image from "next/image";

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Docker",
];

const services = [
  {
    number: "01",
    title: "Frontend Architecture",
    copy: "Interfaces rápidas, accesibles y mantenibles, construidas sobre componentes reutilizables y sistemas de diseño sólidos.",
    detail: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    number: "02",
    title: "Backend Solutions",
    copy: "APIs y servicios seguros, pensados para crecer con el producto y mantener los datos claros desde el primer día.",
    detail: "Node.js · Express · REST · SQL / NoSQL",
  },
  {
    number: "03",
    title: "Product Engineering",
    copy: "Una mirada que conecta negocio, experiencia de usuario y tecnología para convertir ideas en productos que sí se usan.",
    detail: "Figma · Prototipado · Accesibilidad · Performance",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Kode, volver al inicio">
          <span className="brand-mark">K</span>
          <span>Kode.</span>
        </a>

        <nav aria-label="Navegación principal">
          <a href="#proyecto">Proyecto</a>
          <a href="#servicios">Expertise</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a className="header-contact" href="mailto:kode.servicios@gmail.com">
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <aside className="hero-meta" aria-label="Disponibilidad">
          <p className="eyebrow">Ingeniería fullstack</p>
          <div className="availability">
            <span className="status-dot" aria-hidden="true" />
            Disponible para proyectos
          </div>
          <p className="meta-copy">
            Productos digitales útiles, escalables y construidos con criterio.
          </p>
        </aside>

        <div className="hero-main">
          <p className="folio">PORTAFOLIO / 2026</p>
          <h1 id="hero-title">
            Código que sostiene
            <em> productos reales.</em>
          </h1>
          <div className="hero-intro">
            <p>
              Soy <strong>Kode</strong>, ingeniero fullstack. Diseño y desarrollo
              experiencias digitales donde frontend, backend y producto trabajan
              como un solo sistema.
            </p>
            <a className="text-link" href="#proyecto">
              Ver trabajo seleccionado <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <aside className="hero-side" aria-label="Principios de trabajo">
          <div className="monogram" aria-hidden="true">K.</div>
          <p className="side-label">Mi enfoque</p>
          <p>
            Menos ruido. Más intención, rendimiento y sistemas que el equipo
            pueda mantener.
          </p>
        </aside>
      </section>

      <section className="stack-strip" aria-label="Stack tecnológico">
        <p className="eyebrow">Stack seleccionado</p>
        <div className="stack-list">
          {stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="project" id="proyecto" aria-labelledby="project-title">
        <div className="section-index">
          <span>01</span>
          <p>Trabajo seleccionado</p>
        </div>

        <div className="project-visual">
          <div className="project-browser-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <p>mineralschile.com</p>
          </div>
          <Image
            src="/minerals-chile.png"
            alt="Vista del sitio corporativo Minerals Chile Concentrate"
            width={1600}
            height={900}
            priority
          />
        </div>

        <article className="project-copy">
          <p className="eyebrow">Sitio corporativo · Industria minera</p>
          <h2 id="project-title">Minerals Chile Concentrate</h2>
          <p>
            Presencia digital para una compañía chilena con más de 40 años de
            experiencia. El sitio comunica su operación, enfoque sostenible y
            capacidad de exportación internacional con una experiencia clara y
            confiable.
          </p>
          <dl className="project-facts">
            <div>
              <dt>Rol</dt>
              <dd>Diseño &amp; desarrollo</dd>
            </div>
            <div>
              <dt>Tecnología</dt>
              <dd>React · Tailwind CSS</dd>
            </div>
            <div>
              <dt>Entrega</dt>
              <dd>Sitio responsive</dd>
            </div>
          </dl>
          <a
            className="project-link"
            href="https://mineralschile.com"
            target="_blank"
            rel="noreferrer"
          >
            Visitar proyecto <span aria-hidden="true">↗</span>
          </a>
        </article>
      </section>

      <section className="services" id="servicios" aria-labelledby="services-title">
        <div className="services-heading">
          <p className="eyebrow">Capacidades</p>
          <h2 id="services-title">Del concepto al producto.</h2>
          <p>
            Puedo integrarme a un equipo existente o liderar una implementación
            completa, desde la definición técnica hasta la puesta en producción.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article className="service" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <small>{service.detail}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="principles" aria-labelledby="principles-title">
        <p className="eyebrow">Cómo trabajo</p>
        <h2 id="principles-title">
          Buen software no solo funciona.
          <em> Se entiende, se mantiene y evoluciona.</em>
        </h2>
        <div className="principle-grid">
          <p><span>01</span>Decisiones técnicas explicables.</p>
          <p><span>02</span>Comunicación directa y sin humo.</p>
          <p><span>03</span>Calidad visible en cada detalle.</p>
        </div>
      </section>

      <footer id="contacto">
        <div className="footer-top">
          <p className="eyebrow">¿Tienes un proyecto?</p>
          <h2>Construyamos algo que valga la pena.</h2>
          <a className="footer-email" href="mailto:kode.servicios@gmail.com">
            kode.servicios@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <a href="#inicio">Kode®</a>
          <p>Ingeniería fullstack · Producto digital</p>
          <p>Disponible para nuevos proyectos</p>
        </div>
      </footer>
    </main>
  );
}
