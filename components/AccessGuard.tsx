"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAccessRole } from "@/lib/hooks";

const isAuthPage = (path: string) => path === "/login" || path === "/registro";
const isSellerPage = (path: string) => path === "/productos" || path.startsWith("/productos/");

/** Aplica las restricciones de navegación según el perfil elegido. */
export default function AccessGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, ready] = useAccessRole();

  useEffect(() => {
    if (!ready || pathname === "/") return;
    if (!role) {
      if (isAuthPage(pathname)) return;
      router.replace("/");
      return;
    }
    if (role === "vendedor" && !isSellerPage(pathname)) {
      router.replace("/productos");
      return;
    }
    if (role !== "admin" && pathname.startsWith("/admin")) {
      router.replace(role === "vendedor" ? "/productos" : "/tienda");
    }
  }, [pathname, ready, role, router]);

  if (!ready && pathname !== "/") return <div className="container py-5 text-center">Cargando perfil…</div>;
  if (pathname !== "/" && !role && !isAuthPage(pathname)) return <div className="container py-5 text-center">Volviendo a la selección de perfil…</div>;
  if (role === "vendedor" && pathname !== "/" && !isSellerPage(pathname)) {
    return <div className="container py-5 text-center">Este perfil solo permite consultar productos.</div>;
  }
  return <>{children}</>;
}
