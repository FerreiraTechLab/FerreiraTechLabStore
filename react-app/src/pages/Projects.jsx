import { ResearchSection, HandheldSection, StoreTeaser } from '../components/ProjectSections';

function Projects() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro">
        <h1>Projetos</h1>
        <p>Pesquisa acadêmica, ferramentas para portáteis retrô e aplicativos.</p>
      </header>

      <ResearchSection />
      <HandheldSection />
      <StoreTeaser />
    </main>
  );
}

export default Projects;
