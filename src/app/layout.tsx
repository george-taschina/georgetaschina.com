import './globals.css'
import Navbar from './Navbar'
import { Archivo } from 'next/font/google'
import type { Metadata } from 'next'

const archivo = Archivo({
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'George Taschina | Freelancer, Web Developer, Cloud Architect',
  description: 'George Taschina, a professional Freelancer, Web Developer, and Cloud Architect. Providing top-tier web development and cloud architecture services.',
  keywords: ['Freelancer', 'Web Developer', 'Cloud Architect', 'George Taschina', 'Full Stack Developer', 'Next.js', 'React', 'Node.js'],
  authors: [{ name: 'George Taschina' }],
  creator: 'George Taschina',
  publisher: 'George Taschina',
  metadataBase: new URL('https://georgetaschina.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://georgetaschina.com',
    title: 'George Taschina | Freelancer, Web Developer, Cloud Architect',
    description: 'George Taschina, a professional Freelancer, Web Developer, and Cloud Architect. Providing top-tier web development and cloud architecture services.',
    siteName: 'George Taschina Portfolio',
    images: [
      {
        url: '/main_title.webp',
        width: 1200,
        height: 630,
        alt: 'George Taschina - Web Developer & Cloud Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'George Taschina | Freelancer, Web Developer, Cloud Architect',
    description: 'George Taschina, a professional Freelancer, Web Developer, and Cloud Architect. Providing top-tier web development and cloud architecture services.',
    images: ['/main_title.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className='scroll-smooth'>
      <body className={archivo.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
