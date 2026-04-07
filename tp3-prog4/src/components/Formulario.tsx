import { useState } from "react";

type Props = {
  onAgregar: (nombre: string, nivel: string, modalidad: string) => void;
};

function Formulario({ onAgregar }: Props) {
  const [nombre, setNombre] = useState<string>("");
  const [nivel, setNivel] = useState<string>("");
  const [modalidad, setModalidad] = useState<string>("");
  const [error,setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !nivel || !modalidad) {
      setError("⚠️ Todos los campos son obligatorios");
      return;
    }

    if (nombre.length < 3) {
      setError("⚠️ El nombre debe tener al menos 3 caracteres");
      return;
    }

    onAgregar(nombre, nivel, modalidad);
    setNombre("");
    setNivel("");
    setModalidad("");
    setError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        placeholder="Nombre"
      />

      <select value={nivel} onChange={e => setNivel(e.target.value)}>
        <option value="">Nivel</option>
        <option value="Inicial">Inicial</option>
        <option value="Intermedio">Intermedio</option>
        <option value="Avanzado">Avanzado</option>
      </select>

      <select value={modalidad} onChange={e => setModalidad(e.target.value)}>
        <option value="">Modalidad</option>
        <option value="Online">Online</option>
        <option value="Presencial">Presencial</option>
      </select>

      <button type="submit" disabled= {!nombre || !nivel || !modalidad}>
        Agregar
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default Formulario;