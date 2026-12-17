export type EstadoPartido = 'programado' | 'pendiente_revision' | 'finalizado';

export interface Partido {
  _id?: string;
  id?: string;
  deporte: string;
  equipoLocalId: string;
  equipoVisitanteId: string;
  equipoLocalNombre?: string;
  equipoVisitanteNombre?: string;
  arbitroUsuario?: string;
  fecha: string;
  ubicacion: string;
  resultadoLocal?: number | null;
  resultadoVisitante?: number | null;
  resultadoCapitanLocal?: string;
  resultadoCapitanVisitante?: string;
  estado: EstadoPartido;
}