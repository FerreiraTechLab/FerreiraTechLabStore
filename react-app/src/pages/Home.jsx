import { Link } from 'react-router-dom';
import { ResearchSection, HandheldSection, AppsSection } from '../components/ProjectSections';

function Home() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro">
        <h1>
          Pesquiso como distribuir aplicações entre IoT, borda e nuvem e como detectar
          ataques em redes elétricas.
        </h1>
        <p>Também faço ferramentas para portáteis retrô e aplicativos.</p>
        <p className="ftl-byline">
          <Link to="/contact">Weslei Ferreira Santos</Link> · mestrando no PGCOMP/UFBA
        </p>
      </header>

      <ResearchSection />
      <HandheldSection />
      <AppsSection>
        <Link className="ftl-action" to="/projects#aplicativos">Ver todos os aplicativos →</Link>
      </AppsSection>
    </main>
  );
}

export default Home;
