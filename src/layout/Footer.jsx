import { ArrowUp } from 'lucide-react'

export function Footer() {
  return <footer>
    © {new Date().getFullYear()} Ayoub Gourstane
    <a href="#home">Back to top <ArrowUp /></a>
  </footer>
}
