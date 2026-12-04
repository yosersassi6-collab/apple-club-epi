import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Apple Club EPI — Think. Build. Innovate.', description: 'The student technology community at EPI Sup, Sousse, Tunisia.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
