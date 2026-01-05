// Hacemos disponibles nuestras variables de entorno
// guardamos las envs en constantes asi las exportamos
// import.meta.env. siempre es igual (lo que cambia es 'VITE_API_URL', es decir la variable especifica en cada caso.

export const API_URL = import.meta.env.VITE_API_URL
