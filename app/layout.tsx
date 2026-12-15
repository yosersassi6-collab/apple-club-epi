import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Apple Club EPI — Think. Build. Innovate.',
  description: 'Discover Apple Club EPI at EPI Sup, Sousse, Tunisia: workshops, technology, community and student projects.',
  openGraph: {
    title: 'Apple Club EPI — Think. Build. Innovate.',
    description: 'A community of curious minds at EPI Sup, Sousse, Tunisia.',
    images: ['https://appleclub-nu.vercel.app/images/gallery/epi-business-school-group.jpg'],
    type: 'website',
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
