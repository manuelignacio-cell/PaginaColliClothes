"use client";

import { useEffect, useState } from "react";
import { currentUser } from "./auth";
import { loadCart, saveCart } from "./cart";
import { readAll } from "./db";
import type { CartItem, Collection, DbShape, User } from "./types";
import { getProductos } from "./api/productos";
import { getCategorias } from "./api/categorias";
import { useLive } from "./useLive";

export function useCollection<K extends Collection>(
  name: K
): [DbShape[K], boolean] {
  const [data, setData] = useState<DbShape[K]>(
    () => readAll(name)
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        if (name === "products") {
          const result = await getProductos();

          if (active) {
            setData(result as DbShape[K]);
          }
        } else if (name === "categories") {
          const result = await getCategorias();

          if (active) {
            setData(result as DbShape[K]);
          }
        }
      } catch (error) {
        console.error(`Error cargando ${name}:`, error);
      } finally {
        if (active) {
          setReady(true);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [name]);

  return [data, ready];
}

export function useCart(): [CartItem[], (items: CartItem[]) => void] {
  const [items] = useLive<CartItem[]>(loadCart, []);
  return [items, saveCart];
}

export function useSession(): [User | undefined, boolean] {
  return useLive<User | undefined>(currentUser, undefined);
}
