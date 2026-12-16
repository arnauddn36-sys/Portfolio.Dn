import { SiGmail } from 'react-icons/si'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { infos } from './infos.js'

export const contacts = [
  {
    label: 'Gmail',
    icone: SiGmail,
    url: `https://mail.google.com/mail/?view=cm&to=${infos.email}`,
  },
  { label: 'GitHub', icone: FaGithub, url: 'https://github.com/arnauddn36-sys' },
  { label: 'LinkedIn', icone: FaLinkedin, url: 'https://www.linkedin.com/in/arnaud-dn' },
  { label: 'WhatsApp', icone: FaWhatsapp, url: 'https://wa.me/2250503757921' },
]
