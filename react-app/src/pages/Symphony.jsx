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
                  Energia, custo e privacidade também são objetivos do projeto, ainda não avaliados.
                </p>
              </div>
            </div>

            <p>
              Em cenários de Edge-Cloud Continuum, o sistema deve decidir dinamicamente onde executar cada aplicação: 
              em dispositivos IoT com recursos limitados, em servidores de borda com baixa latência, ou na nuvem 
              com alta capacidade computacional. O Symphony utiliza Deep Q-Networks (DQN) para aprender políticas 
              de alocação através de aprendizado por reforço.
            </p>
          </section>

          {/* Objetivos */}
          <section id="objectives" className="doc-section">
            <h2>Objetivos do Projeto</h2>

            <h3>Objetivo Geral</h3>
            <p>
              Desenvolver e avaliar o Symphony, um orquestrador inteligente baseado em IA, capaz de aprender e 
              adaptar-se continuamente para otimizar múltiplos objetivos na alocação de serviços entre nuvem, 
              borda e dispositivos IoT.
            </p>

            <h3>Objetivos Específicos</h3>
            <ul>
              <li>Mapear o estado da arte em heurísticas, metaheurísticas e IA aplicadas à alocação no continuum</li>
              <li>Projetar o Symphony como um algoritmo híbrido combinando heurística + IA</li>
              <li>Implementar o modelo em simuladores (EdgeSimPy, iFogSim2) e ambientes reais</li>
              <li>Avaliar métricas de SLA, energia, custo e privacidade em diferentes cenários</li>
              <li>Comparar o Symphony com baselines tradicionais (First Fit, Best Fit) e métodos de IA puros</li>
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
                <p>No início do treino, o agente imita a solução ótima; depois aprende só pela recompensa</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon bg-green">
                  <i className="fas fa-stopwatch"></i>
                </div>
                <h4>Decisão rápida</h4>
                <p>Cada decisão leva 0,33 ms em média</p>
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
            <p>Para treinar novos modelos de IA sem interface web:</p>
            <div className="code-block">
              <div className="code-header">
                <span className="code-lang">Bash</span>
              </div>
              <pre><code>{`git clone https://github.com/wesleiferreira98/The-Symphony-Project.git
cd The-Symphony-Project
./setup.sh --training
source symphony-venv/bin/activate
cd symphony-training
python src/train/sv3/train_sv3_pure_rl.py`}</code></pre>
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
│  │  (Python)  │    │   (.pt)      │    │ (React/FastAPI)│  │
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
                <p>PyTorch 2.6+</p>
                <p>Treina agentes DQN/RL</p>
              </div>

              <div className="feature-item">
                <h4>Environment</h4>
                <p>Gymnasium</p>
                <p>Simula Edge-Cloud Continuum</p>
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
              <li><strong>Simulação:</strong> EdgeSimPy gera cenários sintéticos de alocação</li>
              <li><strong>Treinamento:</strong> DQN aprende uma política de alocação por tentativa e erro</li>
              <li><strong>Checkpoint:</strong> Modelos treinados são salvos em checkpoints</li>
              <li><strong>Inferência:</strong> Backend FastAPI carrega modelos para uso em tempo real</li>
              <li><strong>Visualização:</strong> Frontend React exibe decisões e métricas interativamente</li>
            </ol>
          </section>

          {/* Metodologia */}
          <section id="methodology" className="doc-section">
            <h2>Abordagem Técnica</h2>
            <p>O Symphony combina inteligência adaptativa com heurísticas práticas:</p>

            <h3>Heurísticas de Referência</h3>
            <ul>
              <li><strong>Least Loaded:</strong> Escolhe o nó viável com menor carga</li>
              <li><strong>First Fit / Best Fit:</strong> Algoritmos determinísticos</li>
            </ul>

            <h3>Aprendizado por Reforço</h3>
            <ul>
              <li><strong>DQN (Deep Q-Networks):</strong> Adequado para decisões rápidas em estados discretos</li>
              <li><strong>PPO (Proximal Policy Optimization):</strong> Robusto em ambientes contínuos</li>
              <li><strong>GCN e GAT:</strong> Redes neurais em grafos, na segunda geração do projeto</li>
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
                <h3>SYRA, a política de decisão do Symphony</h3>
                <ul>
                  <li><strong>78,7% dos prazos (SLA) cumpridos</strong>, contra 70,8% da melhor heurística, na média de quatro topologias</li>
                  <li><strong>41% da distância até o ótimo</strong> recuperada em relação à melhor regra fixa</li>
                  <li><strong>0,33 ms por decisão</strong></li>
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
