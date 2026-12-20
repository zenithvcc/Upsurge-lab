import { categories } from './data/categories.js'
import { projects } from './data/projects.js'
import Wordmark from './components/Wordmark.jsx'
import SurgeLine from './components/SurgeLine.jsx'
import ProjectCard from './components/ProjectCard.jsx'

const featured = projects.filter((p) => p.featured)
const heroProject = featured[0] ?? projects[0]

function countLabel(n) {
  return n === 0 ? 'Coming soon' : `${n} ${n === 1 ? 'project' : 'projects'}`
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap bar">
          <a href="#top" className="brand" aria-label="UPSURGE.LAB, back to top">
            <Wordmark />
          </a>
          <nav aria-label="Primary">
            <a href="#featured">Featured</a>
            <a href="#categories">Categories</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <h1 id="hero-title" className="hero-title">
              A space for ideas, experiments and creations.
            </h1>
            <p className="hero-lead">
              UPSURGE.LAB is where I build and keep my apps, tools, games and learning projects.
              Everything listed here is real and ready to open.
            </p>
            <div className="hero-actions">
              {heroProject && (
                <a
                  className="btn btn-primary"
                  href={heroProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${heroProject.name} (opens in a new tab)`}
                >
                  Open {heroProject.name}
                </a>
              )}
              <a className="btn btn-ghost" href="#categories">Browse the labs</a>
            </div>
          </div>
          <SurgeLine />
        </section>

        <section id="featured" className="section" aria-labelledby="featured-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="featured-title">Featured projects</h2>
              <p>Live and open to use.</p>
            </div>
            <div className="project-grid">
              {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </section>

        <section id="categories" className="section" aria-labelledby="categories-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="categories-title">Categories</h2>
              <p>Every project lives in one of four labs.</p>
            </div>
            <div className="cat-grid">
              {categories.map((c) => {
                const items = projects.filter((p) => p.category === c.id)
                return (
                  <article key={c.id} className="card cat" aria-labelledby={`c-${c.id}`}>
                    <div className="cat-head">
                      <h3 id={`c-${c.id}`}>{c.name}</h3>
                      <span className={`count ${items.length ? '' : 'count-empty'}`}>{countLabel(items.length)}</span>
                    </div>
                    <p className="cat-desc">{c.description}</p>
                    {items.length > 0 ? (
                      <ul className="cat-list">
                        {items.map((p) => (
                          <li key={p.id}>
                            <a href={p.url} target="_blank" rel="noopener noreferrer">
                              {p.name}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="cat-empty">Nothing here yet. The first project for this lab is still in the making.</p>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap foot">
          <div>
            <Wordmark size="sm" />
            <p className="foot-line">A space for ideas, experiments and creations.</p>
          </div>
          <div className="foot-meta">
            <a href="#top">Back to top</a>
            <span>&copy; {new Date().getFullYear()} UPSURGE.LAB</span>
          </div>
        </div>
      </footer>
    </>
  )
}
