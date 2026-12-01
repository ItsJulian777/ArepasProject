import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite: solo necesitamos el plugin de React.
// base: './' permite abrir la carpeta dist en cualquier hosting estático.
export default defineConfig({
  plugins: [react()],
  base: './',
});
