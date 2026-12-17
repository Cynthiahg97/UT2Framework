export interface Equipo {
  _id?: string;
  id?: string;
  nombre: string;
  deporte: string;
  capitanUsuario?: string;
  jugadores?: string[];
  puntos?: number;
}