import SiteHeader from "./components/SiteHeader";

const menuItems = [
  {
    name: "Espresso",
    description: "Intenso, corto y con crema dorada.",
    price: "$38",
  },
  {
    name: "Americano",
    description: "Café limpio para acompañar la mañana.",
    price: "$42",
  },
  {
    name: "Latte",
    description: "Suave, cremoso y servido caliente o frío.",
    price: "$58",
  },
  {
    name: "Chai",
    description: "Especias, leche vaporizada y un final dulce.",
    price: "$62",
  },
  {
    name: "Rol de canela",
    description: "Horneado por la mañana, glaseado ligero.",
    price: "$45",
  },
  {
    name: "Panqué de plátano",
    description: "Rebanada casera con nuez tostada.",
    price: "$48",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="inicio">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Café de barrio · Pan recién hecho</p>
            <h1>Un café tranquilo para empezar bien el día.</h1>
            <p className="hero-text">
              En Café Alba servimos bebidas honestas, pan dulce pequeño y una mesa libre
              para leer, conversar o simplemente bajar el ritmo.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#menu">
                Ver menú
              </a>
              <a className="button button-soft" href="#visitanos">
                Cómo llegar
              </a>
            </div>
          </div>

          <aside className="daily-card" aria-label="Promoción del día">
            <p>Hoy recomendamos</p>
            <strong>Latte con vainilla natural</strong>
            <span>+ rol de canela por $89</span>
          </aside>
        </section>

        <section className="intro-band" aria-label="Datos rápidos">
          <div>
            <strong>7:30 - 20:00</strong>
            <span>Lunes a sábado</span>
          </div>
          <div>
            <strong>Grano local</strong>
            <span>Tostado cada semana</span>
          </div>
          <div>
            <strong>Pet friendly</strong>
            <span>Terraza pequeña</span>
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="section-heading">
            <p className="eyebrow">Menú sencillo</p>
            <h2>Lo necesario, bien hecho.</h2>
          </div>

          <div className="menu-grid">
            {menuItems.map((item) => (
              <article className="menu-item" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <span>{item.price}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section mood-section" id="ambiente">
          <div
            className="mood-image"
            role="img"
            aria-label="Cafetería cálida con café servido en taza"
          ></div>
          <div className="mood-copy">
            <p className="eyebrow">Ambiente</p>
            <h2>Mesas pequeñas, luz suave y cero prisa.</h2>
            <p>
              Diseñamos el espacio para visitas cortas, tardes de lectura y pláticas
              sin ruido de más. La barra queda abierta para pedir recomendaciones.
            </p>
            <ul className="feature-list">
              <li>Wi-Fi estable</li>
              <li>Enchufes junto a la barra</li>
              <li>Música tranquila</li>
            </ul>
          </div>
        </section>

        <section className="visit-section" id="visitanos">
          <div>
            <p className="eyebrow">Visítanos</p>
            <h2>Estamos en la esquina donde huele a pan.</h2>
            <p>Av. Primavera 214, Col. Centro. A dos calles del parque.</p>
          </div>
          <div className="visit-actions">
            <a
              className="button button-primary"
              href="https://maps.google.com/?q=Av.+Primavera+214"
              target="_blank"
              rel="noreferrer"
            >
              Abrir mapa
            </a>
            <a className="phone-link" href="tel:+525512345678">
              55 1234 5678
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Café Alba. Café sencillo, todos los días.</p>
        <a href="#inicio">Volver arriba</a>
      </footer>
    </>
  );
}
