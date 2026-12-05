import type { Metadata } from 'next';import './globals.css';import {Providers} from '@/components/providers';
export const metadata:Metadata={title:'CareerSim — Попробуй профессию до выбора',description:'Интерактивные профессиональные симуляции. Исследуй 24 профессии и найди направление, которое хочется попробовать.',metadataBase:new URL('https://careersim.vercel.app')};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body><Providers>{children}</Providers></body></html>}
