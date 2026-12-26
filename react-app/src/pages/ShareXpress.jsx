import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../ProjectDetails.css';

const screenshots = [
  { src: '/assets/img/sharexpress/captura1.png', alt: 'Escolha entre enviar e receber arquivos' },
  { src: '/assets/img/sharexpress/captura2.png', alt: 'Lista de servidores disponíveis na rede' },
  { src: '/assets/img/sharexpress/captura3.png', alt: 'Conexão manual por endereço IP e porta' },
  { src: '/assets/img/sharexpress/captura4.png', alt: 'Progresso do envio de um arquivo' },
  { src: '/assets/img/sharexpress/captura5.png', alt: 'Informações do servidor de recepção' },
  { src: '/assets/img/sharexpress/captura6.png', alt: 'Lista de arquivos recebidos' },
];

const funcionalidades = [
  'Modos separados para enviar e receber arquivos',
  'Lista de servidores disponíveis na rede',
  'Conexão manual por endereço IP e porta, com teste de conexão',
  'Acompanhamento do envio com porcentagem e tempo',
  'Lista dos arquivos recebidos',
];

function ShareXpress() {
  const [current, setCurrent] = useState(0);

  const move = (step) => {
    setCurrent((prev) => (prev + step + screenshots.length) % screenshots.length);
  };

  return (
    <div className="container-fluid px-4 my-5">
      <section className="project-header">
        <img src="/assets/img/sharexpress/app-logo.png" alt="Logo do ShareXpress" />
        <div className="project-details">
          <h1>ShareXpress</h1>
          <p>
            Solução multiplataforma para compartilhar arquivos e textos de forma rápida e
            segura entre diferentes dispositivos e sistemas operacionais.
          </p>
          <Link to="/projects" className="btn btn-primary details-button">
            Ver todos os projetos
          </Link>
        </div>
      </section>

      <section className="screenshots">
        <h2>Imagens do Aplicativo</h2>
        <div id="screenshots-container">
          <button
            type="button"
            className="arrow left border-0 p-0"
            onClick={() => move(-1)}
            aria-label="Imagem anterior"
          >
            &#10094;
          </button>
          <div className="screenshot-item">
            <img src={screenshots[current].src} alt={screenshots[current].alt} />
          </div>
          <button
            type="button"
            className="arrow right border-0 p-0"
            onClick={() => move(1)}
            aria-label="Próxima imagem"
          >
            &#10095;
          </button>
        </div>
      </section>

      <section className="project-description">
        <h2>Sobre o Aplicativo</h2>
        <h3>Funcionalidades</h3>
        <ul>
          {funcionalidades.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ShareXpress;
