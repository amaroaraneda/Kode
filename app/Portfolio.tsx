import { Navigation, Gallery, Progress } from "./Controls";
import { Stack } from "./Stack";
import { Architecture } from "./Architecture";
import Image from "next/image";

const github = "https://github.com/amaroaraneda",
  linkedin = "https://www.linkedin.com/in/amaro-araneda/",
  email = "am.aranedao@gmail.com";
export default function Portfolio({ en }: { en: boolean }) {
  const t = (es: string, eng: string) => (en ? eng : es);
  const cv = t((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda.pdf", (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda-EN.pdf");
  const cases = [
    [
      t(
        "¿Qué pasa si se reintenta un envío?",
        "What happens when a request is retried?",
      ),
      t(
        "Si la conexión falla después de guardar, la app puede enviar la misma solicitud dos veces. Registré un identificador por operación en PostgreSQL y probé reintentos simultáneos para verificar que se creara una sola solicitud.",
        "If a connection drops after a save, the app may submit twice. I stored an operation ID in PostgreSQL and tested concurrent retries to verify that only one request was created.",
      ),
    ],
    [
      t(
        "¿Cómo valido la identidad corporativa?",
        "How do I verify corporate identity?",
      ),
      t(
        "Implementé la validación de tokens de Microsoft Entra ID en NestJS. Además de la firma, compruebo la vigencia, el emisor y que el token esté destinado a esta API. Las pruebas usan credenciales simuladas.",
        "I implemented Microsoft Entra ID token validation in NestJS. In addition to the signature, I check expiry, issuer and intended audience. The integration tests use simulated credentials.",
      ),
    ],
    [
      t("¿Quién puede revisar una tarea?", "Who can review a task?"),
      t(
        "Separé la identidad del rol operativo. El servidor comprueba los permisos del usuario antes de aceptar acciones de administración, como aprobar o devolver el trabajo de un empleado.",
        "I separated identity from operational permissions. The server checks the user's role before accepting administrative actions such as approving or returning completed work.",
      ),
    ],
    [
      t("¿Dónde se guardan las fotografías?", "Where are photos stored?"),
      t(
        "Separé el almacenamiento de imágenes de la API. El servicio de fotos exige autenticación, comprueba el tamaño y el formato JPEG y guarda el archivo mediante una escritura atómica para evitar copias incompletas.",
        "I separated photo storage from the API. The storage service requires authentication, validates JPEG format and file size, and uses atomic writes to avoid partial files.",
      ),
    ],
  ];
  return (
    <>
      <Progress />
      <div id="inicio" />
      <header>
        <div className="wrap bar">
          <a className="brand" href="#inicio">
            <Image src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg"} width={34} height={34} alt="" />
            Amaro Araneda
          </a>
          <Navigation en={en} />
          <a className="contact" href={"mailto:" + email}>
            {t("Escríbeme", "Email me")} ↗
          </a>
        </div>
      </header>
      <main>
        <section className="wrap hero">
          <div>
            <div className="status">
              <i />
              {t("Disponible para entrevistas", "Available for interviews")}
            </div>
            <h1>
              Amaro
              <br />
              <em>Araneda</em>
            </h1>
            <h2>
              {t(
                "Desarrollador Full Stack Junior",
                "Junior Full Stack Developer",
              )}
            </h2>
            <p>
              {t(
                "Desarrollo aplicaciones web y móviles con TypeScript, React y Node.js. En Protego conecto el trabajo en terreno con el equipo que coordina las reparaciones.",
                "I build web and mobile apps with TypeScript, React and Node.js. At Protego, I connect field technicians with the team coordinating repairs.",
              )}
            </p>
            <div className="location">
              Santiago, Chile · {t("Inglés B2", "English B2")}
            </div>
            <div className="links">
              <a className="primary" href={cv} download>
                {t("Descargar CV", "Download resume")} ↓
              </a>
              <a href="#protego">{t("Ver mi trabajo", "View my work")} ↓</a>
            </div>
            <div className="social">
              <a href={github}>GitHub ↗</a>
              <a href={linkedin}>LinkedIn ↗</a>
              <a
                href={t((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda-EN.pdf", (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Amaro-Araneda.pdf")}
                download
              >
                {t("English CV", "CV en español")} ↓
              </a>
            </div>
          </div>
          <Stack en={en} />
        </section>
        <section id="experiencia" className="band">
          <div className="wrap section">
            <h2>
              <small>01 /</small>
              {t("Experiencia", "Experience")}
            </h2>
            <article>
              <div>
                <h3>Protego S.A.</h3>
                <strong>
                  {t("Práctica Full Stack", "Full Stack Developer Intern")}
                </strong>
                <time>{t("Nov 2026 — Actualidad", "Nov 2026 — Present")}</time>
                <time>
                  {t(
                    "Término previsto en enero de 2027",
                    "Expected completion in January 2027",
                  )}
                </time>
              </div>
              <div>
                <h4>
                  {t(
                    "Gestión de mantenciones en terreno",
                    "Field maintenance management",
                  )}
                </h4>
                <p>
                  {t(
                    "Soy el único desarrollador del sistema. Creé un panel web para asignar y revisar tareas y una app móvil para completar listas de verificación y adjuntar fotografías.",
                    "As the sole developer, I built a web dashboard for assigning and reviewing work and a mobile app for completing checklists and attaching photos.",
                  )}
                </p>
                <dl>
                  {[
                    ["32", t("Endpoints REST", "REST endpoints")],
                    ["15", t("Modelos de datos", "Data models")],
                    ["2", t("Aplicaciones conectadas", "Connected apps")],
                  ].map(([n, label]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{n}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#protego">
                  {t("Explorar caso de estudio", "Explore case study")} ↓
                </a>
                <p className="tech">
                  React · React Native · Expo · NestJS · Prisma · PostgreSQL
                </p>
              </div>
            </article>
            <article>
              <div>
                <h3>Kode</h3>
                <strong>
                  {t("Desarrollador Full Stack", "Full Stack Developer")}
                </strong>
                <time>2026</time>
              </div>
              <div>
                <h4>
                  {t(
                    "Aplicaciones web y automatización",
                    "Web applications and automation",
                  )}
                </h4>
                <p>
                  {t(
                    "Desarrollé interfaces con React y Next.js, integré servicios Node.js con bases de datos relacionales y automaticé tareas con n8n. Usé Docker para configurar entornos de desarrollo.",
                    "I built React and Next.js interfaces, connected Node.js services to relational databases and automated tasks with n8n. I used Docker to configure development environments.",
                  )}
                </p>
                <a href={github + "/Kode"}>
                  {t("Repositorio del portafolio", "Portfolio repository")} ↗
                </a>
              </div>
            </article>
          </div>
        </section>
        <section id="protego" className="wrap section study">
          <h2>
            <small>02 /</small>Protego{" "}
            <em>{t("en terreno", "in the field")}</em>
          </h2>
          <div className="intro">
            <h3>
              {t("Del teléfono al panel de control", "From phone to dashboard")}
            </h3>
            <p>
              {t(
                "Una persona detecta una falla, envía una foto y pide una reparación. Administración recibe la solicitud, asigna el trabajo y revisa el resultado.",
                "A field employee spots a fault, sends a photo and requests a repair. An administrator receives the request, assigns the job and reviews the result.",
              )}
            </p>
          </div>
          <Gallery
            en={en}
            featured
            name="Protego · Demo"
            slides={[
              ["1", t("Panel de administración", "Admin dashboard")],
              ["4", t("Jornada del empleado", "Employee dashboard")],
              ["1b", t("Bandeja de solicitudes", "Request inbox")],
              ["4b", t("Nueva solicitud", "New request")],
            ]}
          />
          <p className="note">
            {t(
              "Datos ficticios de la API de demostración. Capturas móviles de Expo Web.",
              "Sample records from the demo API. Mobile views captured in Expo Web.",
            )}
          </p>
          <div className="design">
            <Architecture en={en} />
            <div className="cases">
              <h3>{t("Decisiones técnicas", "Engineering decisions")}</h3>
              <p>
                {t(
                  "El sistema sigue en desarrollo. Pasaron tres suites locales que cubren la API, el servicio de fotos y su integración con PostgreSQL.",
                  "The system is in development. Three local test suites passed, covering the API, the photo service and their integration with PostgreSQL.",
                )}
              </p>
              {cases.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
              <a className="next" href="#somos">
                {t("Siguiente proyecto", "Next project")} · SOMOS FEA ↓
              </a>
            </div>
          </div>
        </section>
        <section className="wrap section" id="proyectos">
          <h2>
            <small>03 /</small>
            {t("Proyectos", "Projects")}
          </h2>
          <div className="portfolio">
            <article id="somos">
              <div>
                <Gallery
                  en={en}
                  name="SOMOS FEA"
                  slides={[
                    ["3", t("Portada del prototipo", "Prototype home")],
                    [
                      "admin",
                      t(
                        "Panel de accesos · cuentas ficticias",
                        "Access panel · sample users",
                      ),
                    ],
                    ["catalog", t("Catálogo de prueba", "Sample catalog")],
                    [
                      "store",
                      t(
                        "Selección de formato y carrito",
                        "Format selection and cart",
                      ),
                    ],
                    [
                      "reader",
                      t("Lector con PDF de prueba", "Reader with sample PDF"),
                    ],
                    ["3b", t("Archivo fotográfico", "Photo archive")],
                  ]}
                />
              </div>
              <div>
                <small>
                  01 /{" "}
                  {t("Cultura y comercio electrónico", "Arts and e-commerce")}
                </small>
                <h3>SOMOS FEA</h3>
                <p>
                  {t(
                    "Desarrollé la plataforma completa para una colectiva de fotografía. Construí el archivo visual, el lector de publicaciones, la tienda y el panel desde el que el equipo administra contenido y cuentas.",
                    "I built the entire platform for a photography collective, including the visual archive, publication reader, store and dashboard for managing content and accounts.",
                  )}
                </p>
                <p>
                  {t(
                    "En la tienda, cada combinación de tamaño, papel y marco tiene precio y stock propios. El carrito permite revisar la selección antes de comprar. Los pagos aún no están habilitados.",
                    "Each size, paper and frame combination has its own price and stock level. Shoppers can review their selections in the cart. Payments are not yet enabled.",
                  )}
                </p>
                <p className="tech">React · Supabase · Node.js</p>
                <details>
                  <summary>
                    {t(
                      "Qué comprueban las 28 pruebas locales",
                      "What the 28 local tests cover",
                    )}
                  </summary>
                  <p>
                    {t(
                      "Las 28 pasaron. Entre otros casos, comprobé que el carrito respete el stock, que las imágenes conserven su proporción y que el servidor rechace la creación de cuentas sin permisos. La galería usa componentes reales aislados con usuarios, productos y un PDF ficticios.",
                      "All 28 passed. I checked that cart quantities respect stock limits, images retain their aspect ratio and the server rejects unauthorized account creation. The gallery shows isolated components with sample users, products and a test PDF.",
                    )}
                  </p>
                </details>
                <a className="next" href="#minerals">
                  {t("Siguiente", "Next")} · Minerals Chile ↓
                </a>
              </div>
            </article>
            <article id="minerals">
              <div>
                <Gallery
                  en={en}
                  name="Minerals Chile"
                  slides={[
                    ["2", t("Portada corporativa", "Corporate home page")],
                    ["2trabajo", t("Áreas de negocio", "Business areas")],
                  ]}
                />
              </div>
              <div>
                <small>02 / {t("Sitio corporativo", "Corporate site")}</small>
                <h3>Minerals Chile Concentrate</h3>
                <p>
                  {t(
                    "Diseñé y desarrollé el sitio de una empresa minera chilena. Separé las siete páginas en rutas para cargar el código de cada sección cuando se visita.",
                    "I designed and developed a website for a Chilean mining company, splitting its seven pages into routes that load their code on demand.",
                  )}
                </p>
                <p className="tech">React · TypeScript · Tailwind CSS</p>
                <div className="scores">
                  {[
                    [81, t("Rendimiento", "Performance")],
                    [87, t("Accesibilidad", "Accessibility")],
                    [100, t("Buenas prácticas", "Best practices")],
                    [92, "SEO"],
                  ].map(([v, k]) => (
                    <div key={k}>
                      <strong>{v}</strong>
                      {k}
                    </div>
                  ))}
                </div>
                <p className="source">
                  {t(
                    "Lighthouse móvil · 26 dic 2026 · Medianas de tres auditorías de la portada publicada, sobre 100.",
                    "Mobile Lighthouse · Dec 26, 2026 · Median scores out of 100 across three runs on the live home page.",
                  )}
                </p>
                <a href="https://mineralschile.com">
                  {t("Visitar sitio", "Visit website")} ↗
                </a>
                <a className="next" href="#atv">
                  {t("Siguiente", "Next")} · ATV Tenis ↓
                </a>
              </div>
            </article>
            <article id="atv">
              <div>
                <Gallery
                  en={en}
                  name="ATV Tenis"
                  slides={[
                    ["5", t("Portada del circuito", "Circuit home page")],
                    [
                      "5c",
                      t(
                        "Calendario con torneos ficticios",
                        "Calendar with sample tournaments",
                      ),
                    ],
                  ]}
                />
              </div>
              <div>
                <small>
                  03 / {t("Plataforma deportiva", "Sports platform")}
                </small>
                <h3>ATV Tenis</h3>
                <p>
                  {t(
                    "Desarrollé el sitio completo del circuito regional. Integré el calendario, los cuadros de competencia, los rankings y las noticias con una API en PHP y una base de datos relacional.",
                    "I built the entire regional circuit website. I connected the calendar, tournament brackets, rankings and news to a PHP API and a relational database.",
                  )}
                </p>
                <p className="tech">JavaScript · PHP · SQL</p>
                <details>
                  <summary>
                    {t(
                      "Cómo se organiza un torneo",
                      "How a tournament is organized",
                    )}
                  </summary>
                  <p>
                    {t(
                      "Cada torneo puede tener varios cuadros. El calendario permite filtrar por categoría, mes y texto sin recorrer todas las fichas. En la galería usé tres torneos ficticios.",
                      "A tournament can have multiple brackets. Visitors can narrow the calendar by category, month and search text. The gallery uses three sample tournaments.",
                    )}
                  </p>
                </details>
                <a className="next" href={github + "/ATV-Tenis"}>
                  {t("Revisar código", "View source")} ↗
                </a>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap section" id="tecnologias">
          <h2>
            <small>04 /</small>
            {t("Tecnologías", "Technical skills")}
          </h2>
          <p className="focus">
            {t("Tecnologías principales", "Core stack")} ·{" "}
            <strong>TypeScript, React, Node.js, NestJS, PostgreSQL</strong>
          </p>
          <div className="skills">
            {[
              [
                "Frontend",
                "React",
                "Next.js",
                "TypeScript",
                "JavaScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
              ],
              [
                "Backend",
                "Node.js",
                "NestJS",
                t("APIs REST", "REST APIs"),
                "Python",
                "PHP",
              ],
              [
                t("Bases de datos y ORM", "Databases & ORM"),
                "SQL",
                "PostgreSQL",
                "MySQL",
                "Supabase",
                "Prisma ORM",
              ],
              [
                t("Nube y DevOps", "Cloud & DevOps"),
                "Docker",
                "Git",
                "GitHub",
                "Vercel",
                t("AWS · formación académica", "AWS · coursework"),
              ],
              [
                t("Desarrollo móvil", "Mobile development"),
                "React Native",
                "Expo",
              ],
              [
                t("Autenticación", "Authentication"),
                "JWT",
                "OAuth 2.0",
                "Microsoft Entra ID",
              ],
              [
                t("Pruebas", "Testing"),
                t("Pruebas de integración", "Integration testing"),
                t("Pruebas E2E", "End-to-end testing"),
                "Postman",
              ],
              [
                t("Automatización e IA", "Automation & AI"),
                "n8n",
                t("Desarrollo con Codex", "Coding with Codex"),
              ],
            ].map(([group, ...tools]) => (
              <div key={group}>
                <h3>{group}</h3>
                {tools.map((tool) => {
                  const icons: Record<string, string> = {
                    "React Native": "react",
                    "APIs REST": "openapiinitiative",
                    "REST APIs": "openapiinitiative",
                    JWT: "jsonwebtokens",
                    "Prisma ORM": "prisma",
                    CSS3: "css",
                  };
                  const mark =
                    tool === "SQL"
                      ? "≡"
                      : tool.includes("Codex")
                        ? "⌘"
                        : tool.startsWith("AWS")
                          ? "☁"
                          : /testing|Pruebas/.test(tool)
                            ? "✓"
                            : tool === "OAuth 2.0" ||
                                tool === "Microsoft Entra ID"
                              ? "◇"
                              : "";
                  const icon =
                    icons[tool] ??
                    tool.toLowerCase().replace(".", "dot").replace(" ", "");
                  return (
                    <span key={tool}>
                      {mark ? (
                        <b aria-hidden="true">{mark}</b>
                      ) : (
                        <Image
                          width={21}
                          height={21}
                          alt=""
                          src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/icons/" + icon + ".svg"}
                        />
                      )}
                      {tool}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
        <section className="wrap section" id="perfil">
          <h2>
            <small>05 /</small>
            {t("Sobre mí", "About me")}
          </h2>
          <article>
            <div>
              <h3>Duoc UC</h3>
              <strong>
                {t("Ingeniería en Informática", "Computer Engineering")}
              </strong>
              <time>{t("2022 — Actualidad", "2022 — Present")}</time>
            </div>
            <div>
              <h4>
                {t(
                  "Soy Amaro, de Santiago de Chile.",
                  "I'm Amaro, based in Santiago, Chile.",
                )}
              </h4>
              <p>
                {t(
                  "Me gusta seguir una funcionalidad de principio a fin. Cuando alguien pulsa «Enviar» en un teléfono, quiero saber qué ve si pierde la señal y qué queda guardado al volver a intentarlo.",
                  "I like following a feature all the way through. When someone taps Submit on a phone, I want to know what they see if the signal drops and what gets saved when they try again.",
                )}
              </p>
              <p>
                {t(
                  "Ya aprobé todas las asignaturas y estoy terminando mi práctica en Protego, donde también elaboré dos planes de seguridad para gerencia. Busco mi primer puesto después de la práctica en un equipo donde pueda aportar a la interfaz y a la API y aprender en las revisiones de código.",
                  "I have completed my coursework and am finishing my internship at Protego, where I also wrote two security plans for management. I am looking for my first post-internship role on a team where I can work on both the interface and API and learn through code reviews.",
                )}
              </p>
              <p className="tech">
                {t("Español nativo · Inglés B2", "Native Spanish · English B2")}
              </p>
            </div>
          </article>
        </section>
      </main>
      <footer id="contacto">
        <div className="wrap section">
          <h2>
            {t("¿Hablamos de una vacante?", "Hiring a junior developer?")}
          </h2>
          <a className="mail" href={"mailto:" + email}>
            {email} ↗
          </a>
          <div className="social">
            <a href={linkedin}>LinkedIn ↗</a>
            <a href={github}>GitHub ↗</a>
            <a href={cv} download>
              {t("CV", "Resume")} ↓
            </a>
            <a href="#inicio">{t("Volver arriba", "Back to top")} ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
