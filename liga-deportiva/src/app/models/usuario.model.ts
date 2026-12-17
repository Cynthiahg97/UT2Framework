export type RolUsuario = 'admin' | 'normal' | 'capitán' | 'árbitro';

export interface Usuario {
  _id?: string;
  id?: string;
  usuario: string;
  contrasena: string;
  tipo: RolUsuario;
  equipoId?: string;
  arbitroId?: string;
}