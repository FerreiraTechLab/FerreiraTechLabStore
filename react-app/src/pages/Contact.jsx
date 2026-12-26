import { Link } from 'react-router-dom';
import { timeline } from '../data/timeline';

function Contact() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-about">
        <img src="/assets/img/perfil.jpg" alt="Weslei Ferreira Santos" />
        <div>
          <h1>Weslei Ferreira Santos</h1>
          <p className="ftl-byline">Mestrando em Ciência da Computação · PGCOMP/UFBA</p>
          <p>
            Pesquiso orquestração inteligente de aplicações entre IoT, borda e nuvem, aprendizado
            por reforço e detecção de ataques em infraestruturas críticas. Sou bacharel em Ciência
            da Computação pela UESB.
          </p>
          <p>
            A FerreiraTechLab é onde publico esse trabalho: o <Link to="/symphony">Symphony</Link>,
            o <Link to="/horus">Hórus-CDS</Link>, as ferramentas para portáteis retrô e
            os <Link to="/projects#aplicativos">aplicativos</Link>.
          </p>
          <dl className="ftl-skills">
            <dt>Linguagens</dt>
            <dd>Python, Java, Kotlin e C++</dd>
            <dt>Frameworks</dt>
            <dd>PyTorch, TensorFlow, Django e Flask</dd>
          </dl>
        </div>
      </header>

      <section className="ftl-section" id="trajetoria">
        <h2>Trajetória</h2>
        <ol className="ftl-timeline">
          {timeline.map(({ year, summary, items }) => (
            <li key={year}>
              <h3>{year}</h3>
              <div>
                {summary && <p className="ftl-year-summary">{summary}</p>}
                <ul>
                  {items.map((item) => {
                    const { when, text, link } = typeof item === 'string' ? { text: item } : item;
                    return (
                      <li key={text} className={when && 'ftl-dated'}>
                        {when && <span className="ftl-when">{when}</span>}
                        <span>
                          {text}
                          {link && (
                            <>
                              {' '}
                              <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ftl-section" id="contato">
        <h2>Contato</h2>
        <p>Para falar sobre pesquisa ou sobre algum projeto, me escreva pelo LinkedIn. Problemas e sugestões de código vão melhor no GitHub.</p>
        <div className="ftl-buttons">
          <a className="ftl-button" href="https://www.linkedin.com/in/weslei-ferreira-64a123208/" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="ftl-button ftl-button-quiet" href="https://github.com/wesleiferreira98" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
