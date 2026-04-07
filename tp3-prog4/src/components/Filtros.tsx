type Props = {
  filtros: {
    nombre: string;
    nivel: string;
    modalidad: string;
  };
  setFiltros: React.Dispatch<React.SetStateAction<any>>;
};

function Filtros({ filtros, setFiltros }: Props) {
  return (
    <div className="filtros">
      <input
        value={filtros.nombre}
        onChange={e => setFiltros({ ...filtros, nombre: e.target.value })}
        placeholder="Buscar"
      />

      <select
        value={filtros.nivel}
        onChange={e => setFiltros({ ...filtros, nivel: e.target.value })}
      >
        <option value="">Nivel</option>
        <option value="Inicial">Inicial</option>
        <option value="Intermedio">Intermedio</option>
        <option value="Avanzado">Avanzado</option>
      </select>

      <select
        value={filtros.modalidad}
        onChange={e => setFiltros({ ...filtros, modalidad: e.target.value })}
      >
        <option value="">Modalidad</option>
        <option value="Online">Online</option>
        <option value="Presencial">Presencial</option>
      </select>
    </div>
  );
}

export default Filtros;