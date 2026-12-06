import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cihat Salik - Software Engineer',
    short_name: 'Cihat Salik',
    description: 'CV of Cihat Salik, software engineer and independent iOS and macOS developer',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f4ee',
    theme_color: '#f7f4ee',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
} 
