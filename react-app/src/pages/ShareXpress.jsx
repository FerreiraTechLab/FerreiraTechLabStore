import AppPage from '../components/AppPage';

const image = (file, alt) => ({ src: `/assets/img/sharexpress/${file}`, alt });

function ShareXpress() {
  return (
    <AppPage
      name="ShareXpress"
      developer="Weslei Ferreira"
      logo="/assets/img/sharexpress/app-logo.png"
      summary="Compartilha arquivos e textos entre dispositivos e sistemas diferentes."
      repoUrl="https://github.com/wesleiferreira98/ShareXpress"
      notice="O APK está na loja."
      screenshots={[
        image('captura1.png', 'Escolha entre enviar e receber arquivos'),
        image('captura2.png', 'Lista de servidores disponíveis na rede'),
        image('captura3.png', 'Conexão manual por endereço IP e porta'),
        image('captura5.png', 'Informações do servidor de recepção'),
        image('captura6.png', 'Lista de arquivos recebidos'),
      ]}
      features={[
        'Modos separados para enviar e receber arquivos',
        'Lista de servidores disponíveis na rede',
        'Conexão manual por endereço IP e porta, com teste de conexão',
        'Acompanhamento do envio com porcentagem e tempo',
        'Lista dos arquivos recebidos',
      ]}
    />
  );
}

export default ShareXpress;
