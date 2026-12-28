import Selo from './Selo';

// Arquivos que o administrador bloqueou. motivos: mostra também o porquê, na página do aplicativo.
function Suspensos({ downloads = [], motivos }) {
  const suspensos = downloads.filter(({ suspenso }) => suspenso);
  if (!suspensos.length) return null;
  return (
    <div className="ftl-suspended">
      {suspensos.map(({ formato, nome, suspenso }) => (
        <div key={formato}>
          <Selo estado="suspenso">{nome}: download suspenso</Selo>
          {motivos && suspenso.motivo && <p>{suspenso.motivo}</p>}
        </div>
      ))}
    </div>
  );
}

export default Suspensos;
