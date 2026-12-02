import { apiGet } from "./client";
import type { Category } from "../types";

// Consultar categorías del backend
export async function getCategorias(): Promise<Category[]> {
  const data = await apiGet<Category[]>("/api/v1/categorias");

  return data.map((c) => ({
    ...c,
    id: String(c.id),
  }));
}
