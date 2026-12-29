// Visita a loja no Chrome com o Firebase simulado: npm run testar
// Precisa do repositório developersite ao lado, por causa das regras.
// TELAS=/alguma/pasta guarda imagens das páginas. CHROME muda o navegador usado.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { haQuantoTempo } from '../src/data/atualizacao.js';

const PORTA = 4196;
const SITE = `http://localhost:${PORTA}`;
const DADOS = 'http://127.0.0.1:8080/v1/projects/demo-portal/databases/(default)/documents/';
const espera = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const AGENTES = {
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36',
  linux: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1',
};

let certos = 0;
let total = 0;
const conferir = (nome, certo, detalhe = '') => {
  total += 1;
  if (certo) certos += 1;
  else console.log(`FALHA  ${nome}`, detalhe);
};

const vite = spawn('npx', ['vite', '--port', String(PORTA), '--strictPort'], {
  cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'ignore', detached: true,
  env: { ...process.env, VITE_EMULADOR: '1', VITE_FIREBASE_API_KEY: 'local', VITE_FIREBASE_AUTH_DOMAIN: 'local', VITE_FIREBASE_PROJECT_ID: 'demo-portal' },
});
// Sem guardar as páginas anteriores: elas seguram conexões, e o Firebase simulado (HTTP/1.1) só aceita seis
const navegador = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-first-run', '--disable-features=BackForwardCache'] });
const pagina = await navegador.newPage();
pagina.setDefaultTimeout(8000);
const errosDePagina = [];
pagina.on('pageerror', (error) => errosDePagina.push(error.message));

const paraFirestore = (valor) => {
  if (Array.isArray(valor)) return { arrayValue: { values: valor.map(paraFirestore) } };
  if (valor === null) return { nullValue: null };
  if (valor instanceof Date) return { timestampValue: valor.toISOString() };
  if (typeof valor === 'object') return { mapValue: { fields: campos(valor) } };
  return typeof valor === 'number' ? { doubleValue: valor } : { stringValue: valor };
};
const campos = (objeto) => Object.fromEntries(Object.entries(objeto).map(([chave, valor]) => [chave, paraFirestore(valor)]));
const gravar = async (id, dados) => {
  const resposta = await fetch(`${DADOS}apps/${id}`, { method: 'PATCH', headers: { Authorization: 'Bearer owner', 'content-type': 'application/json' }, body: JSON.stringify({ fields: campos(dados) }) });
  if (!resposta.ok) throw new Error(await resposta.text());
};

const texto = (seletor) => pagina.$eval(seletor, (item) => item.innerText).catch(() => '');
const abrir = async (caminho, titulo) => {
  await pagina.goto(SITE + caminho, { waitUntil: 'load' });
  await pagina.waitForFunction((t) => document.querySelector('h1')?.textContent === t, {}, titulo);
};
const loja = async (quantos) => {
  await abrir('/store', 'Loja de aplicativos');
  await pagina.waitForFunction((n) => !document.body.innerText.includes('Carregando') && document.querySelectorAll('.ftl-store-card').length === n, {}, quantos);
};
const cartoes = () => pagina.$$eval('.ftl-store-card h3', (itens) => itens.map((item) => item.textContent).sort().join());
const clicar = async (nome, dentro) => {
  const item = await pagina.evaluateHandle((n, d) => [...document.querySelectorAll(`${d} button`)].find((b) => b.innerText.trim() === n), nome, dentro);
  await item.asElement().click();
};
const noCartao = (nome) => pagina.evaluate((n) => {
  const item = [...document.querySelectorAll('.ftl-store-card')].find((c) => c.querySelector('h3').textContent === n);
  const acao = item.querySelector('.ftl-buttons > :first-child');
  return { texto: item.innerText, sistemas: [...item.querySelectorAll('.ftl-systems li')].map((li) => li.textContent).join(), acao: acao.childNodes[0].textContent + (acao.childNodes[1]?.nodeType === 3 ? acao.childNodes[1].textContent : ''), link: acao.href };
}, nome);
const fotografar = async (nome, inteira = true) => { if (process.env.TELAS) await pagina.screenshot({ path: join(process.env.TELAS, `${nome}.png`), fullPage: inteira }); };
const semEstouro = async (nome, inteira = true) => {
  await fotografar(nome, inteira);
  await pagina.setViewport({ width: 360, height: 740 });
  await espera(200);
  const largura = await pagina.evaluate(() => document.documentElement.scrollWidth);
  conferir(`cabe em 360 px: ${nome}`, largura <= 360, largura);
  await fotografar(`${nome}-360`, inteira);
  await pagina.setViewport({ width: 1280, height: 900 });
};

const roteiro = async () => {
  for (let i = 0; i < 40 && !(await fetch(SITE).catch(() => null)); i += 1) await espera(150);
  await pagina.setViewport({ width: 1280, height: 900 });
  await pagina.setUserAgent(AGENTES.windows);
  const img = (nome) => `${SITE}/assets/img/${nome}`;
  const comum = { descricaoCurta: 'Uma frase sobre o aplicativo', categoria: 'Utilitários', logoUrl: img('pdfshield/captura1.jpg'), funcionalidades: ['Uma coisa'], requisitos: ['Internet'], changelog: ['Mudou'], licenca: 'MIT', userNome: 'Dev de Teste', repoLink: 'https://github.com/teste/projeto' };
  const DIA = 24 * 60 * 60 * 1000;
  const ha = (dias) => new Date(Date.now() - dias * DIA - 60_000);

  // Loja como é hoje: só Android, dados antigos, sem "sistemas"
  await gravar('antigo', { ...comum, nome: 'ShareXpress', versao: '1.8', tamanhoDownload: 10.2, tamanhoInstalado: 20, arquiteturaSuportada: ['armeabi-v7a'], apkUrl: 'https://x.dev/a.apk', screenshotsUrls: [img('sharexpress/captura1.png')] });
  await loja(1);
  conferir('só Android: sem filtro de sistema', (await pagina.$$('.ftl-filters')).length === 1);
  const antigo = await noCartao('ShareXpress');
  conferir('só Android: baixa o APK direto', antigo.acao === 'Baixar APK' && antigo.link === 'https://x.dev/a.apk' && antigo.sistemas === 'Android', JSON.stringify(antigo));
  await abrir('/project/antigo', 'ShareXpress');
  conferir('só Android: ficha de sempre e sem seletor', /Versão\s+1\.8/.test(await texto('.ftl-app-info')) && (await texto('.ftl-app-info')).includes('~10.2 MiB') && (await texto('.ftl-app-info')).includes('~20 MiB') && !(await pagina.$('.ftl-screens-head .ftl-filters')) && Boolean(await pagina.$('.ftl-screens img')));

  // Loja multiplataforma
  const pc = (formato, versao, tamanho, arquitetura = 'x86_64') => ({ url: `https://x.dev/app.${formato}`, versao, tamanho, arquitetura, sha256: 'a'.repeat(64) });
  const vt = (letra, acusaram = 0) => ({ sha256: letra.repeat(64), acusaram, total: 61, quando: 1766000000000 });
  await gravar('multi', { ...comum, publicadoEm: ha(400), atualizadoEm: ha(3), virustotal: { apk: vt('b'), appimage: vt('a'), deb: vt('a'), exe: vt('a', 2) }, nome: 'Multi App', versao: '1.8.0', tamanhoDownload: 31.52, arquiteturaSuportada: ['Todas'], sistemas: ['android', 'linux', 'windows'], apkUrl: 'https://x.dev/app.apk', screenshotsUrls: [img('sharexpress/captura1.png'), img('sharexpress/captura2.png')], telasPcUrls: [img('logo.png')], pc: { appimage: pc('appimage', '1.7.0', 224), deb: pc('deb', '1.7.1', 85.25), exe: pc('exe', '1.7', 90) } });
  await gravar('rpm', { ...comum, publicadoEm: ha(65), atualizadoEm: ha(65), virustotal: { rpm: vt('a', 1) }, nome: 'So Linux', categoria: 'Jogos', versao: '3.2.1', tamanhoDownload: 12, sistemas: ['linux'], apkUrl: null, screenshotsUrls: [], telasPcUrls: [img('logo.png')], pc: { rpm: pc('rpm', '3.2.1', 12, 'arm64') } });
  await gravar('ruim', { ...comum, userNome: null, repoLink: 'https://golpe.dev/teste/projeto', nome: 'Link Ruim', versao: '1', sistemas: ['windows'], apkUrl: 'https://x.dev/escondido.apk', screenshotsUrls: [], telasPcUrls: [], pc: { exe: { ...pc('exe', '1', 1), url: 'javascript:alert(1)' } } });
  // Um arquivo limpo, um sem resultado e um com o resultado de outro arquivo
  await gravar('parcial', { ...comum, nome: 'Parcial', versao: '1', sistemas: ['android', 'linux'], apkUrl: 'https://x.dev/p.apk', screenshotsUrls: [], telasPcUrls: [], pc: { deb: pc('deb', '1', 1), rpm: pc('rpm', '1', 1) }, virustotal: { apk: vt('b'), rpm: vt('c') } });
  await gravar('limpo', { ...comum, nome: 'Limpo', versao: '1', sistemas: ['linux'], screenshotsUrls: [], telasPcUrls: [], pc: { deb: pc('deb', '1', 1), rpm: pc('rpm', '1', 1) }, virustotal: { deb: vt('a'), rpm: vt('a') } });
  await loja(6);
  const multi = await noCartao('Multi App');
  conferir('cartão mostra os sistemas', multi.sistemas === 'Android,Linux,Windows' && multi.acao === 'Baixar', JSON.stringify(multi));
  const comSelo = () => pagina.$$eval('.ftl-store-card', (itens) => itens.filter((c) => c.querySelector('.ftl-verified')).map((c) => [...c.querySelectorAll('.ftl-store-name h3, .ftl-seal, .ftl-verified + p')].map((i) => i.innerText.trim()).join('|')).sort().join('\n'));
  conferir('selo de cada arquivo, entre o nome e a descrição', (await comSelo()) === [
    'Limpo|Verificado pelo VirusTotal|Uma frase sobre o aplicativo',
    'Multi App|Verificado pelo VirusTotal: APK, AppImage, DEB|EXE: 2 de 61 antivírus acusaram|Uma frase sobre o aplicativo',
    'Parcial|Verificado pelo VirusTotal: APK|Uma frase sobre o aplicativo',
    'So Linux|RPM: 1 de 61 antivírus acusou|Uma frase sobre o aplicativo'].join('\n'), await comSelo());
  conferir('cartão mostra o dev e a atualização', multi.texto.replace(/\s*\n\s*/g, '|').startsWith('Multi App|por Dev de Teste|Utilitários|Verificado') && multi.texto.includes('Atualizado há 3 dias'), multi.texto);
  const soLinux = await noCartao('So Linux');
  conferir('app que nunca mudou diz "Publicado"', soLinux.texto.includes('Publicado há 2 meses'), soLinux.texto);
  const HORA = 3_600_000;
  const tempos = [30_000, 60_000, HORA, 23 * HORA, DIA, 29 * DIA, 30 * DIA, 364 * DIA, 365 * DIA, 800 * DIA, -HORA].map((ms) => haQuantoTempo(new Date(0), ms)).join();
  conferir('tempo por extenso', tempos === 'agora mesmo,há 1 minuto,há 1 hora,há 23 horas,há 1 dia,há 29 dias,há 1 mês,há 12 meses,há 1 ano,há 2 anos,agora mesmo', tempos);
  conferir('um arquivo de PC baixa direto', soLinux.acao === 'Baixar RPM' && soLinux.link === 'https://x.dev/app.rpm', JSON.stringify(soLinux));
  const ruim = await noCartao('Link Ruim');
  conferir('link perigoso e APK de sistema desmarcado não aparecem', ruim.acao === 'Detalhes', JSON.stringify(ruim));
  await semEstouro('1-loja');

  // Filtros
  await clicar('Linux', '.ftl-filters');
  conferir('filtra por sistema', (await cartoes()) === 'Limpo,Multi App,Parcial,So Linux', await cartoes());
  await clicar('Jogos', '.ftl-filters');
  conferir('soma os dois filtros', (await cartoes()) === 'So Linux', await cartoes());
  await clicar('Android', '.ftl-filters');
  conferir('avisa quando nada combina', (await cartoes()) === '' && (await texto('main')).includes('Nenhum aplicativo com esses filtros.'));
  await clicar('Todos os sistemas', '.ftl-filters');
  await clicar('Todos', '.ftl-filters');
  conferir('volta a mostrar tudo', (await cartoes()).split(',').length === 6);

  // Página do aplicativo e capturas
  await abrir('/project/multi', 'Multi App');
  const autoria = await pagina.$eval('.ftl-app-intro h1 + .ftl-developer', (p) => `${p.textContent} ${p.querySelector('a').href}`).catch(() => '');
  conferir('página mostra o dev e o dono do código', autoria === 'por Dev de Testecódigo de teste\u00a0↗ https://github.com/teste', autoria);
  const atualizado = await texto('.ftl-app-intro .ftl-updated');
  conferir('página mostra há quanto tempo e a data', /^Atualizado há 3 dias, em \d+ de \S+ de \d{4}$/.test(atualizado), atualizado);
  conferir('relatórios fechados no começo, com os selos à vista', (await pagina.$$eval('.ftl-app-intro .ftl-verified > .ftl-seal', (i) => i.map((s) => s.innerText).join('|'))) === 'Verificado pelo VirusTotal: APK, AppImage, DEB|EXE: 2 de 61 antivírus acusaram' && !(await pagina.$('.ftl-verified details[open]')));
  const linhas = async () => {
    await pagina.click('.ftl-verified details:not([open]) summary').catch(() => {});
    return pagina.$$eval('.ftl-app-intro .ftl-verified li', (itens) => itens.map((li) => {
    const link = li.querySelector('a');
    link?.querySelector('.visually-hidden')?.remove();
    return `${li.querySelector('.ftl-seal').classList[1]} ${li.innerText.replace(/\s+/g, ' ').trim()} ${link ? /^https:\/\/www\.virustotal\.com\/gui\/file\/(\w{4})\w{60}$/.exec(link.href)?.[1] : ''}`;
    }).join('|'));
  };
  const limpo = (nome, letra) => `is-limpo ${nome} Nenhum de 61 antivírus acusou, em 17/12/2025. Relatório ↗ ${letra.repeat(4)}`;
  const linhasMulti = await linhas();
  conferir('página mostra o resultado e o relatório de cada arquivo', linhasMulti === `${limpo('APK', 'b')}|${limpo('AppImage', 'a')}|${limpo('DEB', 'a')}|is-acusado EXE 2 de 61 antivírus acusaram, em 17/12/2025. Relatório ↗ aaaa`, linhasMulti);
  conferir('selo entre o nome e a descrição', await pagina.evaluate(() => { const s = document.querySelector('.ftl-app-intro .ftl-verified'); return s.previousElementSibling.matches('.ftl-developer') && s.nextElementSibling.innerText === 'Uma frase sobre o aplicativo'; }));
  const telas = () => pagina.$$eval('.ftl-screens img', (itens) => itens.map((item) => item.src.split('/').pop()).join());
  conferir('no computador começa pelas telas do PC', (await telas()) === 'logo.png', await telas());
  // Uma captura pequena (300 x 200) e uma grande (1920 x 1080), no lugar da que está na página
  const medir = (largura, altura) => pagina.$eval('.ftl-screens img', async (img, l, a) => {
    const antes = img.src;
    img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${a}"/>`)}`;
    await img.decode();
    const medida = `${img.clientWidth}x${img.clientHeight}`;
    img.src = antes;
    return medida;
  }, largura, altura);
  const medidas = [await medir(300, 200), await medir(1920, 1080)];
  conferir('captura de PC pequena não estica e a grande diminui', medidas[0] === '300x200' && /^69[89]x39\d$/.test(medidas[1]), medidas.join());
  await clicar('Celular', '.ftl-screens-head');
  conferir('troca para as telas do celular', (await telas()) === 'captura1.png,captura2.png' && (await pagina.$eval('.ftl-screens-head [aria-pressed=true]', (b) => b.innerText)) === 'Celular');
  // Galeria
  const naGaleria = () => pagina.$eval('.ftl-gallery', (d) => `${d.querySelector('p').innerText} ${d.querySelector('img').src.split('/').pop()}`).catch(() => 'fechada');
  await pagina.click('.ftl-screens button:nth-child(2)');
  await pagina.waitForSelector('.ftl-gallery[open]');
  conferir('abre na captura clicada', (await naGaleria()) === '2 de 2 captura2.png', await naGaleria());
  conferir('página desfocada atrás', (await pagina.evaluate(() => getComputedStyle(document.querySelector('.ftl-gallery'), '::backdrop').backdropFilter)) === 'blur(12px)');
  await pagina.click('.ftl-gallery-next');
  conferir('seta avança e volta ao começo', (await naGaleria()) === '1 de 2 captura1.png', await naGaleria());
  await pagina.keyboard.press('ArrowLeft');
  conferir('setas do teclado', (await naGaleria()) === '2 de 2 captura2.png', await naGaleria());
  const arrastar = (de, ate) => pagina.evaluate((x1, x2) => {
    const alvo = document.querySelector('.ftl-gallery img');
    const em = (x) => new Touch({ identifier: 1, target: alvo, clientX: x, clientY: 300 });
    alvo.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [em(x1)], changedTouches: [em(x1)] }));
    alvo.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [em(x2)] }));
  }, de, ate);
  await arrastar(100, 300);
  await espera(100);
  conferir('arrastar o dedo', (await naGaleria()) === '1 de 2 captura1.png', await naGaleria());
  await pagina.waitForFunction(() => document.querySelector('.ftl-gallery img').complete);
  const cabe = () => pagina.$eval('.ftl-gallery img', (i) => { const r = i.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= window.innerWidth && r.height > 200; });
  conferir('imagem inteira na tela', await cabe());
  await semEstouro('5-galeria', false);
  await pagina.keyboard.press('Escape');
  conferir('Esc fecha e o foco volta para a captura', await pagina.waitForFunction(() => !document.querySelector('.ftl-gallery') && document.activeElement.matches('.ftl-screens button')).then(() => true, () => false));
  await pagina.click('.ftl-screens button');
  await pagina.waitForSelector('.ftl-gallery[open]');
  await pagina.mouse.click(200, 600);
  conferir('clicar fora fecha', (await naGaleria()) === 'fechada');
  await clicar('PC', '.ftl-screens-head');
  await pagina.click('.ftl-screens button');
  await pagina.waitForSelector('.ftl-gallery[open]');
  conferir('uma captura só não tem setas', (await naGaleria()) === '1 de 1 logo.png' && !(await pagina.$('.ftl-gallery-next')));
  await pagina.click('.ftl-gallery-top button');
  await pagina.waitForFunction(() => !document.querySelector('.ftl-gallery'));

  const ficha = await texto('.ftl-app-info');
  conferir('ficha com a versão de cada arquivo', ficha.includes('Versão 1.8.0 · 31,5 MB') && ficha.includes('Versão 1.7.1 · 64 bits · 85,3 MB') && !ficha.includes('MiB'), ficha);
  await semEstouro('2-app');

  // Janela para escolher a plataforma
  await pagina.click('.ftl-app-intro button.ftl-button');
  await pagina.waitForSelector('dialog[open]');
  const ordem = () => pagina.$$eval('dialog h3', (itens) => itens.map((item) => item.innerText.replace(/\s+/g, ' ')).join());
  conferir('Windows vem primeiro no Windows', (await ordem()) === 'Windows Seu sistema,Android,Linux', await ordem());
  const links = await pagina.$$eval('dialog a', (itens) => itens.map((item) => item.href.split('/').pop()).join());
  conferir('todos os arquivos na janela', links === 'app.exe,app.apk,app.appimage,app.deb', links);
  const naJanela = await pagina.$$eval('dialog .ftl-scan', (itens) => itens.map((i) => `${i.parentElement.querySelector('strong').innerText} ${i.innerText}`).join('|'));
  conferir('resultado junto de cada arquivo na janela', naJanela === 'EXE VirusTotal: 2 de 61 antivírus acusaram|APK VirusTotal: Nenhum de 61 antivírus acusou|AppImage VirusTotal: Nenhum de 61 antivírus acusou|DEB VirusTotal: Nenhum de 61 antivírus acusou', naJanela);
  conferir('ajuda para escolher', /Ubuntu, Debian, Mint/.test(await texto('dialog')) && /assinatura digital/.test(await texto('dialog')) && /Versão 1\.7\.0 · 64 bits · 224 MB/.test(await texto('dialog')), await texto('dialog'));
  await pagina.hover('dialog .ftl-download');
  const cores = await pagina.$eval('dialog .ftl-download', (a) => [a, ...a.children].map((item) => `${getComputedStyle(item).color}${item.matches('.is-acusado') ? getComputedStyle(item).backgroundColor : ''}`));
  conferir('texto legível com o mouse em cima', cores.every((cor) => cor === 'rgb(255, 255, 255)' || cor === 'rgb(77, 53, 0)rgb(255, 223, 133)'), cores.join());
  await semEstouro('3-baixar', false);
  await pagina.keyboard.press('Escape');
  await pagina.waitForFunction(() => !document.querySelector('dialog'));
  conferir('foco volta para o botão Baixar', await pagina.evaluate(() => document.activeElement.matches('.ftl-app-intro button.ftl-button')));
  await pagina.click('.ftl-app-intro button.ftl-button');
  await pagina.waitForSelector('dialog[open]');
  await pagina.mouse.click(5, 5);
  conferir('fecha com Esc e clicando fora', await pagina.waitForFunction(() => !document.querySelector('dialog')).then(() => true, () => false));

  for (const [agente, esperado, telaInicial] of [['linux', 'Linux Seu sistema,Android,Windows', 'PC'], ['android', 'Android Seu sistema,Linux,Windows', 'Celular'], ['iphone', 'Android,Linux,Windows', 'Celular']]) {
    await pagina.setUserAgent(AGENTES[agente]);
    await abrir('/project/multi', 'Multi App');
    await pagina.click('.ftl-app-intro button.ftl-button');
    await pagina.waitForSelector('dialog[open]');
    const inicial = await pagina.$eval('.ftl-screens-head [aria-pressed=true]', (b) => b.innerText);
    conferir(`visitante ${agente}`, (await ordem()) === esperado && inicial === telaInicial, `${await ordem()} / ${inicial}`);
  }

  await abrir('/project/rpm', 'So Linux');
  conferir('só PC: sem seletor', (await telas()) === 'logo.png' && !(await pagina.$('.ftl-screens-head .ftl-filters')) && (await texto('.ftl-app-info')).includes('ARM 64 bits'));
  conferir('com um antivírus acusando mostra o alerta e o relatório', (await linhas()) === 'is-acusado RPM 1 de 61 antivírus acusou, em 17/12/2025. Relatório ↗ aaaa', await linhas());
  await abrir('/project/parcial', 'Parcial');
  conferir('sem resultado, ou com o de outro arquivo, diz que falta', (await linhas()) === 'is-limpo APK Nenhum de 61 antivírus acusou, em 17/12/2025. Relatório ↗ bbbb|is-pendente DEB Ainda sem análise. |is-pendente RPM Ainda sem análise. ', await linhas());
  // Downloads bloqueados pelo painel
  const bloqueio = { motivo: 'Dois antivírus acusaram este arquivo.', quando: 1766000000000 };
  await gravar('suspenso', { ...comum, nome: 'Suspenso', versao: '1', sistemas: ['android', 'windows'], apkUrl: 'https://x.dev/s.apk', screenshotsUrls: [], telasPcUrls: [], pc: { exe: pc('exe', '1', 1) }, virustotal: { apk: vt('b'), exe: vt('a', 2) }, bloqueados: { exe: bloqueio } });
  await gravar('parado', { ...comum, nome: 'Parado', versao: '1', apkUrl: 'https://x.dev/t.apk', screenshotsUrls: [], bloqueados: { apk: bloqueio } });
  await pagina.setUserAgent(AGENTES.windows);
  await loja(8);
  const selosDe = (nome) => pagina.evaluate((n) => [...[...document.querySelectorAll('.ftl-store-card')].find((c) => c.querySelector('h3').textContent === n).querySelectorAll('.ftl-seal')].map((s) => s.innerText).join('|'), nome);
  conferir('cartão diz o que está suspenso', (await selosDe('Suspenso')) === 'Verificado pelo VirusTotal: APK|EXE: download suspenso', await selosDe('Suspenso'));
  const parado = await noCartao('Parado');
  conferir('tudo suspenso: sem botão de baixar', parado.acao === 'Detalhes' && (await selosDe('Parado')) === 'APK: download suspenso', JSON.stringify(parado));
  await abrir('/project/suspenso', 'Suspenso');
  conferir('página mostra o motivo e mantém o relatório', (await texto('.ftl-suspended')).includes(bloqueio.motivo) && (await linhas()).includes('is-acusado EXE 2 de 61'), await texto('.ftl-app-intro'));
  await semEstouro('6-suspenso');
  await pagina.click('.ftl-app-intro button.ftl-button');
  await pagina.waitForSelector('dialog[open]');
  conferir('arquivo suspenso não tem link na janela', (await pagina.$$eval('dialog a', (a) => a.map((i) => i.href).join())) === 'https://x.dev/s.apk' && (await texto('dialog .is-suspenso')).includes('Download suspenso') && !(await pagina.content()).includes('app.exe'), await texto('dialog'));
  await semEstouro('7-baixar-suspenso', false);
  await abrir('/project/parado', 'Parado');
  conferir('página sem nada para baixar', !(await texto('.ftl-app-intro .ftl-buttons')).includes('Baixar') && !(await pagina.content()).includes('t.apk'), await texto('.ftl-app-intro'));
  // Resultado de um arquivo que não é o que está na loja
  await gravar('trocado', { ...comum, nome: 'Trocado', versao: '1', sistemas: ['linux'], screenshotsUrls: [], telasPcUrls: [], pc: { deb: pc('deb', '1', 1) }, virustotal: { deb: vt('c') } });
  await abrir('/project/trocado', 'Trocado');
  conferir('resultado de outro arquivo não vale', !(await pagina.$('.ftl-verified')));
  // App descontinuado: os ids são os da loja de verdade (descontinuados.js)
  await gravar('qC93lClEoFW4IfltrnDk', { ...comum, nome: 'Área Salva', versao: '2.1', apkUrl: 'https://x.dev/area.apk', logoUrl: img('areasalva/app-logo.png'), screenshotsUrls: [img('areasalva/captura1.png')], virustotal: { apk: vt('b') } });
  await gravar('sk34vP892JYEcwfxye0W', { ...comum, nome: 'PDF Shield', versao: '1.6.0', apkUrl: 'https://x.dev/shield.apk', screenshotsUrls: [] });
  await loja(11);
  const parou = await noCartao('Área Salva');
  conferir('descontinuado: cartão leva ao substituto', parou.acao.startsWith('Ver o PDF Shield') && parou.link.endsWith('/project/sk34vP892JYEcwfxye0W') && (await selosDe('Área Salva')) === 'Descontinuado', JSON.stringify(parou));
  await semEstouro('8-loja-descontinuado');
  await abrir('/project/qC93lClEoFW4IfltrnDk', 'Área Salva');
  conferir('descontinuado: página explica e não tem download', (await texto('.ftl-app-intro')).includes('agora faz parte do PDF Shield') && !(await texto('.ftl-app-intro')).includes('ainda não está disponível') && !(await pagina.content()).includes('area.apk'), await texto('.ftl-app-intro'));
  await semEstouro('9-descontinuado');
  await pagina.click('.ftl-app-intro .ftl-buttons .ftl-button');
  conferir('descontinuado: o botão abre o substituto', await pagina.waitForFunction(() => document.querySelector('h1')?.textContent === 'PDF Shield').then(() => true, () => false));
  await abrir('/project/ruim', 'Link Ruim');
  conferir('sem dados não mostra autoria nem data', !(await pagina.$('.ftl-developer, .ftl-updated')));
  conferir('sem arquivo válido avisa', (await texto('.ftl-app-intro')).includes('O download ainda não está disponível.'));
  await abrir('/sharexpress', 'ShareXpress');
  conferir('página do ShareXpress continua igual', (await pagina.$$('.ftl-screens img')).length === 5 && (await texto('main')).includes('O APK está na loja.'));
  await abrir('/rules', 'Envie seu app');
  conferir('diretrizes falam dos formatos', /AppImage, DEB ou RPM/.test(await texto('main')) && (await texto('main')).includes('podem ser enviados ao VirusTotal, que os compartilha'));
  await semEstouro('4-diretrizes');
  conferir('sem erros de página', !errosDePagina.length, errosDePagina.join('\n'));
};

try {
  await roteiro();
} catch (error) {
  total += 1;
  console.log('FALHA  o roteiro parou:', error.stack.split('\n').filter((l) => !l.includes('node_modules')).slice(0, 5).join('\n'));
  console.log('Página:', (await texto('body')).slice(0, 600));
  await fotografar('0-parou');
} finally {
  console.log(`loja ${certos}/${total}`);
  await navegador.close();
  process.kill(-vite.pid);
}
process.exit(certos === total ? 0 : 1);
