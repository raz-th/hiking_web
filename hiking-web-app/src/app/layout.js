import './globals.css';

export const metadata = {
    title: 'Hike · trasee montane din România',
    description: 'Trasee montane din România pe hartă: înregistrare GPS, vremea pe vârf, raportări de pe traseu și locație live pentru cei de acasă.',
};

export const viewport = {
    themeColor: '#121311',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ro">
            <body>{children}</body>
        </html>
    );
}
