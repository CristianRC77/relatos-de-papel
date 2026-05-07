/**
 * Mock de usuarios para pruebas y desarrollo
 */
export const users = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    email: 'juan@example.com',
    password: '123456',
    avatar: 'https://via.placeholder.com/40',
    telefono: '555-0100',
    direccion: 'Calle Principal 123'
  },
  {
    id: 2,
    nombre: 'María García',
    email: 'maria@example.com',
    password: '123456',
    avatar: 'https://via.placeholder.com/40',
    telefono: '555-0101',
    direccion: 'Avenida Central 456'
  },
  {
    id: 3,
    nombre: 'Carlos López',
    email: 'carlos@example.com',
    password: '123456',
    avatar: 'https://via.placeholder.com/40',
    telefono: '555-0102',
    direccion: 'Plaza Mayor 789'
  }
];

// Usuario por defecto para simular sesión activa
export const defaultUser = {
  id: 1,
  nombre: 'Juan Pérez',
  email: 'juan@example.com',
  avatar: 'https://via.placeholder.com/40',
  telefono: '555-0100',
  direccion: 'Calle Principal 123'
};
