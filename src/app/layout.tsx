import type { Metadata } from 'next';
import './globals.css';
import { Footer, FloatingWhatsApp, Header } from '@/components/Site';

export const metadata: Metadata = {
 title: { default: 'Mukesh Production | Wedding Photography & Films', template: '%s | Mukesh Production' },
 description: 'Wedding photography, cinematic films and celebration stories by Mukesh Production. Based in India, available for your once-in-a-lifetime moments.',
 openGraph: { title: 'Mukesh Production — Stories that stay forever', description: 'Thoughtful wedding photography and cinematic films.', type: 'website' },
};
const localBusiness = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Mukesh Production', telephone: '+91 98715 77333', description: 'Wedding photography, wedding cinematography, videography and film production.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(localBusiness)}}/><Header/><main>{children}</main><Footer/><FloatingWhatsApp/></body></html>; }
