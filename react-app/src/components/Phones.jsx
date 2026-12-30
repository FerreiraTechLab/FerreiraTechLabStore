// Telas reais dos aplicativos: a primeira é a do computador, as outras são de celular.
const SCREENS = ['loja/torrentwave-pc.webp', 'loja/pdfshield-cofre.webp', 'loja/torrentwave-baixando.webp'];

function Phones() {
  return (
    <div className="ftl-phones" aria-hidden="true">
      {SCREENS.map((file) => <img key={file} src={`/assets/img/${file}`} alt="" />)}
    </div>
  );
}

export default Phones;
