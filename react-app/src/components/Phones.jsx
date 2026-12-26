// Telas reais dos aplicativos, cortadas embaixo pela borda da faixa.
const SCREENS = ['areasalva/captura1.png', 'sharexpress/captura1.png', 'pdfshield/captura1.jpg'];

function Phones() {
  return (
    <div className="ftl-phones" aria-hidden="true">
      {SCREENS.map((file) => <img key={file} src={`/assets/img/${file}`} alt="" />)}
    </div>
  );
}

export default Phones;
