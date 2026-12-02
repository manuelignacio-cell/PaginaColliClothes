import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AccessGuard from "@/components/AccessGuard";

export const metadata: Metadata = {
  title: "Colli Clothes",
  description: "Tienda de ropa urbana. Desarrollado por alumnos Duoc!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container py-4"><AccessGuard>{children}</AccessGuard></main>
        <Footer />
      </body>
    </html>
  );
}
