import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Transcode raster imports to WebP at build time. No resize is applied, so
    // intrinsic dimensions are unchanged — safe for the GSAP sections that
    // measure element/scroll width on mount.
    imagetools({
      defaultDirectives: (url) => {
        if (/[?&]raw/.test(url.search)) return new URLSearchParams()
        if (/\.(png|jpe?g)$/i.test(url.pathname)) {
          return new URLSearchParams({ format: 'webp', quality: '78' })
        }
        return new URLSearchParams()
      },
    }),
  ],
})
