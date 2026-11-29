import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Kyoto — seu portfólio começa aqui',description:'Responda cinco perguntas. Saia com um portfólio e um README prontos para editar.',icons:{icon:'/kyoto-mark.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
