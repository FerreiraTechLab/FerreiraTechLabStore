import { Link } from 'react-router-dom';

const rules = [
  {
    title: 'Código aberto',
    items: [
      'O aplicativo precisa ser open source.',
      'O código deve estar em um repositório público no GitHub ou no GitLab.',
      'Você precisa ter a propriedade e os direitos sobre o código.',
    ],
  },
  {
    title: 'Conteúdo da página',
    items: [
      'Uma descrição breve e uma longa, explicando o que o aplicativo faz e para quem.',
      'Um changelog com as mudanças de cada versão.',
    ],
  },
  {
    title: 'Monetização',
    items: [
      'O aplicativo pode exibir anúncios.',
      'Aplicativos pagos ainda não são aceitos.',
    ],
  },
  {
    title: 'O que não é aceito',
    items: [
      'Discurso de ódio, como racismo, nazismo, misoginia, homofobia ou qualquer outra forma de preconceito.',
      'Conteúdo violento ou que incentive atividades ilegais.',
      'Material que viole direitos autorais ou propriedade intelectual.',
    ],
  },
  {
    title: 'Remoção',
    items: [
      'Aplicativos que violarem estas diretrizes podem ser removidos sem aviso prévio.',
      'Violações graves podem levar ao banimento permanente.',
    ],
  },
];

function Rules() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro">
        <h1>Envie seu app</h1>
        <p>Aplicativos de outros desenvolvedores também podem entrar na lista. Confira as diretrizes antes de enviar.</p>
      </header>

      <section className="ftl-section">
        <h2>Diretrizes</h2>
        <ol className="ftl-timeline ftl-rules">
          {rules.map(({ title, items }) => (
            <li key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="ftl-section">
        <h2>Como enviar</h2>
        <p>
          Entre no portal de desenvolvedores e informe o link do repositório, as descrições e as
          capturas de tela. Ao enviar, você concorda com as diretrizes acima.
        </p>
        <p>Ainda não tem acesso ao portal? <Link className="ftl-action" to="/contact#contato">Fale comigo</Link>.</p>
        <div className="ftl-buttons">
          <a className="ftl-button" href="https://developer-ferreiratechlab.web.app/" target="_blank" rel="noopener noreferrer">
            Abrir o portal ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Rules;
