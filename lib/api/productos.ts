import { apiGet } from "./client";
import type { Product } from "../types";

// Estructura que devuelve Spring Boot
interface BackendProduct {
  id: number;
  nombre: string;
  descripcion: string;
  categoriaId: number;
  categoriaNombre: string;
  precio: number;
  oferta: boolean;
  precioOferta: number;
  stock: number;
  stockCritico: number;
  talla: string;
  img?: string;
}

// Consultar productos y adaptarlos al frontend
export async function getProductos(): Promise<Product[]> {
  const data = await apiGet<BackendProduct[]>("/api/v1/productos");

  return data.map((p) => ({
    id: String(p.id),
    nombre: p.nombre,
    descripcion: p.descripcion,
    categoria: String(p.categoriaId),
    precio: p.precio,
    oferta: p.oferta,
    precioOferta: p.precioOferta,
    stock: p.stock,
    stockCritico: p.stockCritico,
    talla: p.talla,
    img: p.img,
  }));
}
