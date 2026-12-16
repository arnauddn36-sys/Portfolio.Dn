import { SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiHono, SiSocketdotio, SiSqlite, SiPostgresql, SiMongodb, SiSupabase, SiPrisma, SiGit, SiGithub, SiDocker, SiVite, SiFigma, SiTelegram } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
// Icônes des outils Microsoft Office (utilisés dans la section Expérience)
import { FaFileWord, FaFileExcel, FaFilePowerpoint } from 'react-icons/fa'
import { PiMicrosoftOutlookLogo } from 'react-icons/pi'
import IconeCanva from '../components/ui/IconeCanva.jsx'
import { competences } from './competences.js'
import { projets } from './projets.js'
import { experiences } from './experiences.js'
import { SiFastapi } from 'react-icons/si'


export const logos = {
  HTML: { icone: SiHtml5, couleur: '#E34F26' },
  CSS: { icone: SiCss, couleur: '#1572B6' },
  JavaScript: { icone: SiJavascript, couleur: '#F7DF1E' },
  React: { icone: SiReact, couleur: '#61DAFB' },
  'Tailwind CSS': { icone: SiTailwindcss, couleur: '#06B6D4' },
  'Node.js': { icone: SiNodedotjs, couleur: '#5FA04E' },
  'Express': { icone: SiExpress },
  Hono: { icone: SiHono, couleur: '#E36002' },
  'Socket.IO': { icone: SiSocketdotio },
  SQLite: { icone: SiSqlite, couleur: '#0F80CC' },
  PostgreSQL: { icone: SiPostgresql, couleur: '#4169E1' },
  MongoDB: { icone: SiMongodb, couleur: '#47A248' },
  Supabase: { icone: SiSupabase, couleur: '#3FCF8E' },
  Prisma: { icone: SiPrisma },
  FastAPI: { icone: SiFastapi, couleur: '#00C5BA' },
  Git: { icone: SiGit, couleur: '#F05032' },
  GitHub: { icone: SiGithub },
  Docker: { icone: SiDocker, couleur: '#2496ED' },
  Vite: { icone: SiVite, couleur: '#646CFF' },
  Figma: { icone: SiFigma, couleur: '#F24E1E' },
  Canva: { icone: IconeCanva },
  'VS Code': { icone: VscVscode, couleur: '#007ACC' },
  Word: { icone: FaFileWord, couleur: '#2B579A' },
  Excel: { icone: FaFileExcel, couleur: '#217346' },
  PowerPoint: { icone: FaFilePowerpoint, couleur: '#D24726' },
  Outlook: { icone: PiMicrosoftOutlookLogo, couleur: '#0078D4' },
}

// Liste unique de toutes les technologies utilisées dans le site (sans doublons).
export const listeTechnologies = [
  ...new Set([
    ...competences.flatMap((c) => c.technologies),
    ...projets.flatMap((p) => p.technologies),
    ...experiences.flatMap((e) => e.technologies),
  ]),
]
