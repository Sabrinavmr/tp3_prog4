import Participante from "../models/Participante";

type Props = {
  participante: Participante;
  onEliminar: (id: number) => void;
};

function ParticipanteCard({ participante, onEliminar }: Props) {
  return (
    <div className="card">
      <h3>{participante.nombre}</h3>
      <p>{participante.nivel}</p>
      <p>{participante.modalidad}</p>

      <button onClick={() => onEliminar(participante.id)}>
        Eliminar
      </button>
    </div>
  );
}

export default ParticipanteCard;