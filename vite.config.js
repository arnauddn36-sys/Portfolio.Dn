// On importe la fonction qui permet de configurer Vite
import { defineConfig } from 'vite'
// On importe le plugin qui permet à Vite de comprendre React (JSX)
import react from '@vitejs/plugin-react'
// On importe le plugin qui branche Tailwind CSS sur Vite
import tailwindcss from '@tailwindcss/vite'

// On exporte la configuration de notre projet
export default defineConfig({
  // On active les deux plugins : React et Tailwind
  plugins: [react(), tailwindcss()],
  // base './' rend les chemins relatifs : le site marchera sur GitHub Pages, Netlify, etc.
  base: './',
  server: {
    watch: {
      // Vite ne surveille pas les photos de public/ : sous Windows, une photo verrouillée
      // (ouverte ailleurs, synchronisée par OneDrive...) faisait planter le serveur (erreur EBUSY).
      // Si tu changes la photo, recharge simplement la page avec Ctrl+F5.
      ignored: ['**/public/photo*'],
    },
  },
})
