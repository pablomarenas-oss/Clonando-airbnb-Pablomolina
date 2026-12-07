import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clon de Airbnb",
  description: "Proyecto 4Geeks: clon de la interfaz de Airbnb con Next.js y React",
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="es">
    <body className="bg-white text-gray-900 antialiased">{children}</body>
  </html>
);

export default RootLayout;
