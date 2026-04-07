export default class Participante {
  id: number;
  nombre: string;
  nivel: string;
  modalidad: string;

  constructor(nombre: string, nivel: string, modalidad: string) {
    this.id = Date.now();
    this.nombre = nombre;
    this.nivel = nivel;
    this.modalidad = modalidad;
  }
}