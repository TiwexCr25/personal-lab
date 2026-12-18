import '../styles/App.css';

function ProjectCard({ image = '?', name = 'Proyecto' }) {
  return (
    <article className="project-card">
      <div className="project-card__preview" aria-hidden="true">
        <span className="project-card__placeholder">{image}</span>
      </div>
      <h3>{name}</h3>
    </article>
  );
}

function App() {
  return (
    <main className="app-shell">
      <div className="decorative-orb decorative-orb--top" aria-hidden="true" />
      <div className="decorative-orb decorative-orb--bottom" aria-hidden="true" />
      <button className="settings-button" type="button" aria-label="Abrir ajustes">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20.3h-3v-.08a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7.02 15a1.7 1.7 0 0 0-1.56-1.03H5.4v-3h.08A1.7 1.7 0 0 0 7.02 9.94a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.12-2.12.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1.03-1.56V4.64h3v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06a1.7 1.7 0 0 0-.34 1.88 1.7 1.7 0 0 0 1.56 1.03h.08v3h-.08A1.7 1.7 0 0 0 19.4 15Z" />
        </svg>
      </button>

      <header className="hero">
        <div className="hero__copy">
          <h1>Personal Lab</h1>
          <p>Tu espacio de experimentación y desarrollo.</p>
        </div>
      </header>

      <section className="search-panel" aria-label="Buscar proyectos">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input type="search" placeholder="Buscar proyectos..." aria-label="Buscar proyectos" />
      </section>

      <nav className="filters" aria-label="Filtros de proyectos">
        <button className="filter-button filter-button--filter" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="8" cy="17" r="2" />
          </svg>
          Filtros
        </button>
        <button className="filter-button filter-button--active" type="button">Todos</button>
        <button className="filter-button" type="button">Juegos</button>
        <button className="filter-button" type="button">Utilidades</button>
      </nav>

      <section className="project-section">
        <div className="section-heading">
          <h2>Juegos clásicos</h2>
          <span>3 proyectos</span>
        </div>
        <div className="project-grid project-grid--games">
          <ProjectCard />
          <ProjectCard />
          <ProjectCard />
        </div>
      </section>

      <section className="project-section">
        <div className="section-heading">
          <h2>Utilidades</h2>
          <span>2 proyectos</span>
        </div>
        <div className="project-grid project-grid--utilities">
          <ProjectCard />
          <ProjectCard />
        </div>
      </section>
    </main>
  )
}

export default App