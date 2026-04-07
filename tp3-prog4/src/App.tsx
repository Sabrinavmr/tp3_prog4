import { useState, useEffect } from "react";
import Formulario from "./components/Formulario";
import Filtros from "./components/Filtros";
import ParticipanteCard from "./components/ParticipanteCard";
import Participante from "./models/Participante";
import "./components/styles.css";

type FiltrosType = {
  nombre: string;
  nivel: string;
  modalidad: string;
};

function App() {
  const [participantes, setParticipantes] = useState<Participante[]>(() => {
  const data = localStorage.getItem("participantes");
  return data ? JSON.parse(data) : [];
  });
  const [filtros, setFiltros] = useState<FiltrosType>({
    nombre: "",
    nivel: "",
    modalidad: ""
  });

 // useEffect(() => {
    //const data: Participante[] = JSON.parse(localStorage.getItem("participantes") || "[]");
    //const data = JSON.parse(localStorage.getItem("participantes") || "[]");
   // console.log("Datos del storage:", data);
   // setParticipantes(data);
  //}, []);

  useEffect(() => {
    localStorage.setItem("participantes", JSON.stringify(participantes));
  }, [participantes]);

  const agregarParticipante = (nombre: string, nivel: string, modalidad: string) => {
    const nuevo = new Participante(nombre, nivel, modalidad);
    setParticipantes([...participantes, nuevo]);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes(participantes.filter(p => p.id !== id));
  };

  const resetearDatos = () => {
    localStorage.removeItem("participantes");
    setParticipantes([]);
  };

  const participantesFiltrados = participantes.filter(p =>
    p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase()) &&
    (filtros.nivel === "" || p.nivel === filtros.nivel) &&
    (filtros.modalidad === "" || p.modalidad === filtros.modalidad)
  );

  return (
    <div>
      <h1>Gestión de Participantes</h1>

      <Formulario onAgregar={agregarParticipante} />

      <Filtros filtros={filtros} setFiltros={setFiltros} />

      <button onClick={() => setFiltros({ nombre: "", nivel: "", modalidad: "" })}>
        Limpiar filtros
      </button>

      <button onClick={resetearDatos}>
        Resetear datos
      </button>

      <p className="contador">
        Mostrando {participantesFiltrados.length} de {participantes.length}
      </p>

      {participantesFiltrados.length === 0 ? (
        <p>No hay participantes</p>
      ) : (
        participantesFiltrados.map(p => (
          <ParticipanteCard
            key={p.id}
            participante={p}
            onEliminar={eliminarParticipante}
          />
        ))
      )}
    </div>
  );
}

export default App;