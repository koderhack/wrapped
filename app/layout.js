import "./globals.css";

export const metadata = {
  title: "Diabetes Wrapped · 2026",
  description: "Twoje podsumowanie glikemii w stylu Wrapped (dane demo/CSV/Nightscout).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl" style={{ background: '#050508' }}>
      <head>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossOrigin="" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossOrigin="" defer></script>
        <script src="https://unpkg.com/three@0.160.0/build/three.min.js" crossOrigin="" defer></script>
      </head>
      <body style={{ margin: 0, background: '#050508', color: '#f2efe9', minHeight: '100vh' }}>{children}</body>
    </html>
  );
}
