import { Urbanist } from 'next/font/google';
import './globals.css';

const urbanist = Urbanist({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });

export const metadata = {
    title: 'Hike · trasee montane din România',
    description: 'Trasee montane din România pe hartă: vremea de pe vârf, raportări de pe traseu, înregistrare GPS și locație live pentru cei de acasă.',
};

export const viewport = {
    themeColor: '#F4F5EF',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ro" className={urbanist.variable}>
            <body>{children}</body>
        </html>
    );
}
