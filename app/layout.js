import './globals.css';

export const metadata = {
  title: 'Waka Air',
  description: 'A social app for pilots: flights as photo stories, airports as passport stamps.',
  applicationName: 'Waka Air',
  appleWebApp: { capable: true, title: 'Waka Air', statusBarStyle: 'default' },
  icons: { icon: '/icon.svg' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
