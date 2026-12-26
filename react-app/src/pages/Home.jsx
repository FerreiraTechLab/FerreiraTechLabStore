import { Link } from 'react-router-dom';
import Bench from '../components/Bench';
import { ResearchSection, HandheldSection, StoreTeaser } from '../components/ProjectSections';

function Home() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-intro-home">
        <h1>
          Pesquiso como distribuir aplicações entre IoT, borda e nuvem e como detectar
          ataques em redes elétricas.
        </h1>
        <p>
          Também faço ferramentas para portáteis retrô e aplicativos. Sou{' '}
          <Link to="/contact">Weslei Ferreira Santos</Link>, mestrando no PGCOMP/UFBA.
        </p>
        <Bench />
      </header>

      <ResearchSection />
      <HandheldSection />
      <StoreTeaser />
    </main>
  );
}

export default Home;
