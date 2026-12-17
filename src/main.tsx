import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// English: a flowing script for names, an elegant serif for titles, a clean modern sans for reading
import '@fontsource/great-vibes/400.css'
import '@fontsource/playfair-display/500.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/500-italic.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
// Telugu
// Telugu calligraphy for Srirasthu · Subhamasthu · Avighnamasthu
import '@fontsource/suravaram/400.css'
import '@fontsource/noto-serif-telugu/400.css'
import '@fontsource/noto-serif-telugu/500.css'
import '@fontsource/noto-serif-telugu/600.css'
import '@fontsource/noto-serif-telugu/700.css'

import './styles.css'
import './closing.css'
import './premium.css'
import './typography.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
