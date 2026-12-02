"use client";
import { useRouter } from "next/navigation";
import { prepareAdminLogin, startGuestMode, startSellerMode } from "@/lib/auth";

const profiles = [
  {
    key: "admin",
    title: "Administrador",
    description: "Acceso completo al sistema: productos, categorías, usuarios, órdenes, reportes y configuración.",
    detail: "Requiere credenciales de administrador",
    action: "Ingresar como administrador",
    className: "profile-admin",
  },
  {
    key: "vendedor",
    title: "Vendedor",
    description: "Consulta el catálogo, revisa el stock, los precios y el detalle de cada producto. Sin permisos para modificar información.",
    detail: "Solo lectura · Catálogo de productos",
    action: "Entrar al catálogo",
    className: "profile-seller",
  },
  {
    key: "cliente",
    title: "Cliente / Invitado",
    description: "Explora la tienda, revisa las categorías, descubre ofertas y realiza tus compras como invitado.",
    detail: "Sin crear una cuenta ni iniciar sesión",
    action: "Entrar a la tienda",
    className: "profile-customer",
  },
] as const;

export default function Home() {
  const router = useRouter();

  function choose(key: (typeof profiles)[number]["key"]) {
    if (key === "admin") {
      prepareAdminLogin();
      router.push("/login");
    } else if (key === "vendedor") {
      startSellerMode();
      router.push("/productos");
    } else {
      startGuestMode();
      router.push("/tienda");
    }
  }

  return (
    <section className="profile-chooser py-4 py-lg-5">
      <div className="text-center mb-5">
        <span className="profile-eyebrow">COLLI CLOTHES</span>
        <h1 className="display-5 fw-bold mt-2 mb-3">¿Cómo deseas ingresar?</h1>
        <p className="lead text-muted mb-0">Selecciona tu perfil para continuar al sistema.</p>
      </div>
      <div className="row g-4 justify-content-center">
        {profiles.map((profile, index) => (
          <div className="col-12 col-md-6 col-xl-4" key={profile.key}>
            <article className={`card profile-card h-100 ${profile.className}`}>
              <div className="card-body p-4 p-xl-4 d-flex flex-column">
                <div className="profile-number mb-4">0{index + 1}</div>
                <h2 className="h3 fw-bold mb-3">{profile.title}</h2>
                <p className="text-muted flex-grow-1">{profile.description}</p>
                <p className="small profile-detail mb-4">{profile.detail}</p>
                <button className="btn btn-dark w-100 py-2" onClick={() => choose(profile.key)}>
                  {profile.action}
                </button>
              </div>
            </article>
          </div>
        ))}
      </div>
      <p className="text-center text-muted small mt-4 mb-0">Tu navegación y permisos dependerán del perfil seleccionado.</p>
    </section>
  );
}
