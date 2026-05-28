import "./globals.css";

export const metadata = {
  title: "Caio Lima",
  description: "Links de Caio Lima",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
