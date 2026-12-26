import React, { useState } from 'react';
import SymphonyHero from '../components/heroes/SymphonyHero';
import '../SymphonyDocs.css';

function Symphony() {
  const [activeSection, setActiveSection] = useState('intro');
  const [copiedId, setCopiedId] = useState(null);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="symphony-docs">
      <SymphonyHero onResults={() => scrollToSection('results')} />

      {/* Main Content */}
      <div className="symphony-main">
        {/* Sidebar Navigation */}
        <aside className="symphony-sidebar">
          <nav className="sidebar-nav">
            <div className="nav-section">
              <h4>Introdução</h4>
              <a
                href="#intro"
                className={activeSection === 'intro' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('intro'); }}
              >
                Visão Geral
              </a>
              <a
                href="#objectives"
                className={activeSection === 'objectives' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('objectives'); }}
              >
                Objetivos
              </a>
              <a
                href="#features"
                className={activeSection === 'features' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
              >
                Principais Funcionalidades
              </a>
            </div>

            <div className="nav-section">
              <h4>Começando</h4>
              <a
                href="#quickstart"
                className={activeSection === 'quickstart' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('quickstart'); }}
              >
                Quick Start
              </a>
              <a
                href="#installation"
                className={activeSection === 'installation' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('installation'); }}
              >
                Instalação Detalhada
              </a>
            </div>

            <div className="nav-section">
              <h4>Arquitetura</h4>
              <a
                href="#architecture"
                className={activeSection === 'architecture' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('architecture'); }}
              >
                Visão Arquitetural
              </a>
              <a
                href="#components"
                className={activeSection === 'components' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('components'); }}
              >
                Componentes
              </a>
              <a
                href="#dataflow"
                className={activeSection === 'dataflow' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('dataflow'); }}
              >
                Fluxo de Dados
              </a>
            </div>

            <div className="nav-section">
              <h4>Metodologia</h4>
              <a
                href="#methodology"
                className={activeSection === 'methodology' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('methodology'); }}
              >
                Abordagem Técnica
              </a>
              <a
                href="#metrics"
                className={activeSection === 'metrics' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('metrics'); }}
              >
                Métricas e Avaliação
              </a>
              <a
                href="#results"
                className={activeSection === 'results' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('results'); }}
              >
                Resultados
              </a>
            </div>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="symphony-content">
          {/* Introdução */}
          <section id="intro" className="doc-section">
            <h1>Introdução ao Symphony</h1>
            <p className="lead">
              O Symphony é um projeto de pesquisa de mestrado desenvolvido por Weslei Ferreira Santos (PGCOMP/UFBA) 
              que propõe um modelo inteligente e adaptativo para orquestração de aplicações no Edge–Cloud Continuum.
            </p>

            <div className="info-card">
              <div className="info-card-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="info-card-content">
                <h3>Por que Symphony?</h3>
                <p>
                  Aplicações modernas exigem decisões de alocação complexas que vão além da simples latência. 
                  O Symphony usa aprendizado por reforço para cumprir os prazos (SLA) das aplicações. 
                  Energia, custo e privacidade ficam para etapas futuras.
                </p>
              </div>
            </div>

            <p>
              Em cenários de Edge-Cloud Continuum, o sistema deve decidir dinamicamente onde executar cada aplicação: 
              em dispositivos IoT com recursos limitados, em servidores de borda com baixa latência, ou na nuvem 
              com alta capacidade computacional. A política atual, a SYRA-G, enxerga a rede como um grafo e dá uma
              nota a cada nó candidato. Ela aprende primeiro imitando a solução ótima e depois por reforço,
              com PPO (Proximal Policy Optimization).
            </p>
          </section>

          {/* Objetivos */}
          <section id="objectives" className="doc-section">
            <h2>Objetivos do Projeto</h2>

            <h3>Objetivo Geral</h3>
            <p>
              Desenvolver o Symphony e usá-lo para comparar políticas aprendidas, da família SYRA, com regras
              simples, planejadores e a solução ótima, medindo os prazos cumpridos (SLA) e o tempo de decisão
              em cenários simulados.
            </p>

            <h3>Objetivos Específicos</h3>
            <ul>
              <li>Modelar aplicações, servidores, enlaces e falhas em um ambiente comum de simulação</li>
              <li>Calcular a solução ótima de cada episódio, para saber até onde uma política pode chegar</li>
              <li>Desenvolver a SYRA, para topologias fixas, e a SYRA-G, para redes que mudam de forma e tamanho</li>
              <li>Comparar todas as políticas com as mesmas chegadas, descontando do prazo o tempo de decisão</li>
              <li>Testar as políticas com prazos apertados, quedas de servidores e redes não vistas no treino</li>
              <li>Identificar o que mais pesa na qualidade: a informação recebida, o treinamento ou a arquitetura da rede</li>
              <li>Oferecer uma interface web para configurar, executar e acompanhar os experimentos</li>
            </ul>
          </section>

          {/* Funcionalidades */}
          <section id="features" className="doc-section">
            <h2>Principais Funcionalidades</h2>

            <div className="feature-grid">
              <div className="feature-item">
                <div className="feature-icon bg-blue">
                  <i className="fas fa-robot"></i>
                </div>
                <h4>Aprendizado com tutor</h4>
                <p>A SYRA-G começa imitando a solução ótima; depois o PPO a refina pela recompensa, sem se afastar demais do que ela aprendeu</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-green">
                  <i className="fas fa-stopwatch"></i>
                </div>
                <h4>Decisão rápida</h4>
                <p>Cada decisão leva cerca de 2,5 ms em média</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-yellow">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h4>Comparação justa</h4>
                <p>Todas as políticas são avaliadas com as mesmas chegadas e topologias</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-purple">
                  <i className="fas fa-sync-alt"></i>
                </div>
                <h4>Cenários variados</h4>
                <p>Topologia, carga e falhas podem ser configuradas separadamente</p>
              </div>
            </div>
          </section>

          {/* Quick Start */}
          <section id="quickstart" className="doc-section">
            <h2>Quick Start</h2>
            <p>
              O repositório ainda não é público: o código será publicado ao final da dissertação.
              Os comandos abaixo só vão funcionar a partir daí.
            </p>

            <h3>Pré-requisitos</h3>
            <ul>
              <li>Python 3.9+ (recomendado: 3.13)</li>
              <li>Node.js 16+ e npm</li>
              <li>Git 2.20+</li>
              <li>4GB RAM (recomendado: 8GB+)</li>
              <li>Docker 20.10+ (opcional)</li>
            </ul>

            <h3>Setup Completo</h3>
            <div className="code-block">
              <div className="code-header">
                <span className="code-lang">Bash</span>
                <button 
                  className={`code-copy ${copiedId === 'setup' ? 'copied' : ''}`} 
                  onClick={() => handleCopy('git clone https://github.com/wesleiferreira98/The-Symphony-Project.git\ncd The-Symphony-Project\n./setup.sh --full\ncd symphony-web\n./start.sh', 'setup')}
                >
                  <i className={`fas ${copiedId === 'setup' ? 'fa-check' : 'fa-copy'}`}></i>
                </button>
              </div>
              <pre><code>{`# Clone o repositório
git clone https://github.com/wesleiferreira98/The-Symphony-Project.git
cd The-Symphony-Project

# Execute o setup completo
./setup.sh --full

# Inicie a interface web
cd symphony-web
./start.sh`}</code></pre>
            </div>

            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              <span>Acesse http://localhost:3000 para visualizar a interface web interativa!</span>
            </div>
          </section>

          {/* Instalação Detalhada */}
          <section id="installation" className="doc-section">
            <h2>Instalação Detalhada</h2>

            <h3>Apenas Training (Desenvolvimento de Modelos)</h3>
            <p>Para treinar a SYRA-G sem a interface web, em três etapas:</p>
            <div className="code-block">
              <div className="code-header">
                <span className="code-lang">Bash</span>
              </div>
              <pre><code>{`git clone https://github.com/wesleiferreira98/The-Symphony-Project.git
cd The-Symphony-Project
./setup.sh --training
source symphony-venv/bin/activate
cd symphony-training
mkdir -p runs

# 1. Gera as demonstrações com a solução ótima (demorado)
python scripts/make_continuum_demos.py --tau 0.5 --n 300 --workers 3 \\
  --out runs/demos.json

# 2. Treina a rede para imitar as demonstrações
python scripts/bc_diagnostic.py --demos runs/demos.json --slack-features \\
  --class-weight BURST_ANALYTICS:serve=4 --rollout \\
  --out runs/bc.json --save runs/syra_g_bc.pth

# 3. Refina com PPO, já descontando o tempo de decisão
python scripts/ppo_from_bc.py --demos runs/demos.json \\
  --init runs/syra_g_bc.pth --bc-diag runs/bc.json \\
  --lambda-episodes 8 --terminal-penalty 2 --mono-slack only \\
  --charge-ms 2.47 --out runs/ppo.json --save runs/syra_g.pth`}</code></pre>
            </div>

            <h3>Apenas Web Interface</h3>
            <p>Para executar apenas a interface interativa com modelos pré-treinados:</p>
            <div className="code-block">
              <div className="code-header">
                <span className="code-lang">Bash</span>
              </div>
              <pre><code>{`git clone https://github.com/wesleiferreira98/The-Symphony-Project.git
cd The-Symphony-Project
./setup.sh --web
cd symphony-web
./start.sh`}</code></pre>
            </div>
          </section>

          {/* Arquitetura */}
          <section id="architecture" className="doc-section">
            <h2>Arquitetura do Sistema</h2>
            <p className="lead">
              O Symphony é composto por quatro camadas principais que trabalham em conjunto para 
              otimizar a alocação de aplicações no continuum.
            </p>

            <div className="code-block">
              <div className="code-header">
                <span className="code-lang">Estrutura</span>
              </div>
              <pre><code>{`┌─────────────────────────────────────────────────────────────┐
│                    SYMPHONY PROJECT                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────┐    ┌──────────────┐    ┌────────────────┐  │
│  │  TRAINING  │───▶│   MODELS     │───▶│   WEB APP      │  │
│  │  (Python)  │    │   (.pth)     │    │ (React/FastAPI)│  │
│  └────────────┘    └──────────────┘    └────────────────┘  │
│       │                    │                     │           │
│   PyTorch            Checkpoints            Real-time       │
│   NumPy              Metadata               Inference       │
│   Gymnasium          Tensorboard            WebSockets      │
│       │                    │                     │           │
│  ┌────▼────────┐    ┌─────▼──────┐    ┌────────▼────────┐ │
│  │ Environment │    │ Evaluation │    │  Visualization  │ │
│  │ Simulation  │    │ Metrics    │    │  Monitoring     │ │
│  └─────────────┘    └────────────┘    └─────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘`}</code></pre>
            </div>

            <h3>Camadas do Sistema</h3>

            <h4>1. Camada de Dispositivos (IoT/Usuários)</h4>
            <p>Onde as aplicações surgem (sensores, veículos conectados, dispositivos móveis).</p>

            <h4>2. Camada Edge/Fog</h4>
            <p>Nós próximos ao usuário com baixa latência para execução de tarefas críticas em tempo real.</p>

            <h4>3. Camada Cloud</h4>
            <p>Alta capacidade de processamento e armazenamento para tarefas pesadas e análises globais.</p>

            <h4>4. Camada de Orquestração (Symphony)</h4>
            <ul>
              <li><strong>Monitoramento:</strong> Coleta métricas (carga, latência e disponibilidade dos servidores)</li>
              <li><strong>Decisor de Alocação:</strong> Política aprendida ou heurística</li>
              <li><strong>Executor:</strong> Aloca a aplicação no nó escolhido, em simulação</li>
              <li><strong>Feedback/Aprendizado:</strong> Ajusta políticas com base no desempenho observado</li>
            </ul>
          </section>

          {/* Componentes */}
          <section id="components" className="doc-section">
            <h2>Componentes Técnicos</h2>

            <div className="feature-grid">
              <div className="feature-item">
                <h4>Training Engine</h4>
                <p>PyTorch + PyTorch Geometric</p>
                <p>Treina a SYRA-G por imitação e PPO</p>
              </div>

              <div className="feature-item">
                <h4>Environment</h4>
                <p>Simulador próprio em Python</p>
                <p>Simula borda, névoa e nuvem, com banda limitada</p>
              </div>

              <div className="feature-item">
                <h4>Backend API</h4>
                <p>FastAPI + Uvicorn</p>
                <p>Serve inferência e dados</p>
              </div>

              <div className="feature-item">
                <h4>Frontend</h4>
                <p>React 18 + TypeScript</p>
                <p>Interface interativa</p>
              </div>
            </div>
          </section>

          {/* Fluxo de Dados */}
          <section id="dataflow" className="doc-section">
            <h2>Fluxo de Dados</h2>
            <p>O Symphony opera em um ciclo contínuo de treinamento, avaliação e inferência:</p>

            <ol>
              <li><strong>Simulação:</strong> O simulador sorteia a rede e as chegadas de cada episódio</li>
              <li><strong>Demonstrações:</strong> Um otimizador, que conhece o episódio inteiro, resolve 300 episódios</li>
              <li><strong>Imitação:</strong> A SYRA-G aprende a reproduzir essas decisões sem ver o futuro</li>
              <li><strong>Reforço:</strong> O PPO refina a política, já descontando do prazo o tempo de decisão</li>
              <li><strong>Checkpoint:</strong> Modelos treinados são salvos em checkpoints</li>
              <li><strong>Inferência:</strong> Backend FastAPI carrega modelos para uso em tempo real</li>
              <li><strong>Visualização:</strong> Frontend React exibe decisões e métricas interativamente</li>
            </ol>
          </section>

          {/* Metodologia */}
          <section id="methodology" className="doc-section">
            <h2>Abordagem Técnica</h2>
            <p>
              A SYRA-G é a segunda geração da política do Symphony. A primeira, a SYRA, usava uma Dueling DQN
              com uma saída fixa para cada nó. A nova avalia todos os nós com a mesma função, por isso
              funciona em redes de 8 a 20 nós sem novo treinamento.
            </p>

            <h3>Como a SYRA-G decide</h3>
            <ul>
              <li><strong>Rede em grafo (GATv2):</strong> Lê os nós e os enlaces, com CPU, memória, latência e banda</li>
              <li><strong>Atributos de caminho:</strong> Informam se cada nó cumpre o prazo e se há recursos e banda até ele. São o que mais pesa na qualidade</li>
              <li><strong>Nota por candidato:</strong> Compara os nós e também a opção de recusar a aplicação</li>
              <li><strong>Meta por classe:</strong> Busca atender ao menos metade das aplicações de cada classe. É um alvo, ainda não cumprido em todos os episódios</li>
            </ul>

            <h3>Políticas de comparação</h3>
            <ul>
              <li><strong>Nearest Node:</strong> Escolhe o nó mais próximo com CPU e memória livres</li>
              <li><strong>Regra de folga:</strong> Só considera nós que cumprem o prazo e têm banda no caminho</li>
              <li><strong>MPC:</strong> Planeja os próximos passos, mas leva cerca de 0,8 s por decisão, mais que os prazos</li>
              <li><strong>Ótimo offline:</strong> Conhece o episódio inteiro e serve como teto</li>
            </ul>
          </section>

          {/* Métricas */}
          <section id="metrics" className="doc-section">
            <h2>Métricas e Avaliação</h2>

            <div className="feature-grid">
              <div className="feature-item">
                <div className="feature-icon bg-blue">
                  <i className="fas fa-tachometer-alt"></i>
                </div>
                <h4>SLA</h4>
                <p>Porcentagem de aplicações que cumprem o prazo</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-green">
                  <i className="fas fa-clock"></i>
                </div>
                <h4>Latência</h4>
                <p>Tempo de resposta das aplicações alocadas</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-yellow">
                  <i className="fas fa-balance-scale"></i>
                </div>
                <h4>Balanceamento</h4>
                <p>Distribuição da carga entre os servidores</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-purple">
                  <i className="fas fa-stopwatch"></i>
                </div>
                <h4>Custo da decisão</h4>
                <p>Tempo que a política leva para escolher um nó</p>
              </div>
            </div>
            <p>Energia, custo operacional e privacidade estão planejados para as próximas etapas.</p>
          </section>

          {/* Resultados */}
          <section id="results" className="doc-section">
            <h2>Resultados preliminares</h2>

            <div className="info-card">
              <div className="info-card-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <div className="info-card-content">
                <h3>SYRA-G, a segunda geração da política de decisão</h3>
                <ul>
                  <li><strong>80,1% dos prazos (SLA) cumpridos</strong>, já descontado o tempo de decisão</li>
                  <li><strong>68,7%</strong> com a melhor regra simples que atende todas as classes de aplicação</li>
                  <li><strong>91,4%</strong> no ótimo, que conhece o futuro</li>
                  <li><strong>Cerca de 2,5 ms por decisão</strong>, em CPU</li>
                </ul>
              </div>
            </div>

            <p>
              Resultados preliminares, obtidos em simulação com capacidade limitada. O ótimo é calculado
              conhecendo de antemão todas as requisições, por isso serve como teto de comparação.
            </p>
          </section>
        </main>

        {/* Table of Contents */}
        <aside className="symphony-toc">
          <h4>Nesta Página</h4>
          <ul>
            <li><a href="#intro" onClick={(e) => { e.preventDefault(); scrollToSection('intro'); }}>Introdução</a></li>
            <li><a href="#objectives" onClick={(e) => { e.preventDefault(); scrollToSection('objectives'); }}>Objetivos</a></li>
            <li><a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Funcionalidades</a></li>
            <li><a href="#quickstart" onClick={(e) => { e.preventDefault(); scrollToSection('quickstart'); }}>Quick Start</a></li>
            <li><a href="#installation" onClick={(e) => { e.preventDefault(); scrollToSection('installation'); }}>Instalação</a></li>
            <li><a href="#architecture" onClick={(e) => { e.preventDefault(); scrollToSection('architecture'); }}>Arquitetura</a></li>
            <li><a href="#components" onClick={(e) => { e.preventDefault(); scrollToSection('components'); }}>Componentes</a></li>
            <li><a href="#dataflow" onClick={(e) => { e.preventDefault(); scrollToSection('dataflow'); }}>Fluxo de Dados</a></li>
            <li><a href="#methodology" onClick={(e) => { e.preventDefault(); scrollToSection('methodology'); }}>Metodologia</a></li>
            <li><a href="#metrics" onClick={(e) => { e.preventDefault(); scrollToSection('metrics'); }}>Métricas</a></li>
            <li><a href="#results" onClick={(e) => { e.preventDefault(); scrollToSection('results'); }}>Resultados</a></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

export default Symphony;
