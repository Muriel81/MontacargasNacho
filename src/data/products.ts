export interface Product {
  id: number;
  title: string;
  price: number | string;
  description: string;
  category: "Eléctrico" | "Combustión";
  image: string;
  specs: string[];
}

export const products: Product[] = [
  // 6 ELÉCTRICOS
  {
    id: 1,
    title: "Toyota 8FBE15 - Eléctrico",
    price: "Consultar",
    category: "Eléctrico",
    description: "Montacargas de 3 ruedas ultra compacto para pasillos estrechos.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    specs: ["Capacidad: 1.5 Ton", "Altura: 4.5m", "Batería: 48V"]
  },
  {
    id: 2,
    title: "Jungheinrich EFG 216",
    price: "Consultar",
    category: "Eléctrico",
    description: "Máxima eficiencia energética con tecnología de Ion-Litio.",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=800",
    specs: ["Capacidad: 1.6 Ton", "Tecnología AC", "Carga rápida"]
  },
  {
    id: 3,
    title: "Crown RR 5700 Reach",
    price: "Consultar",
    category: "Eléctrico",
    description: "Diseñado para maximizar el espacio en bodegas de gran altura.",
    image: "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=800",
    specs: ["Altura: 11m", "Pantalla táctil", "Cámara en horquillas"]
  },
  {
    id: 4,
    title: "Raymond 7000 Series",
    price: "Consultar",
    category: "Eléctrico",
    description: "Versatilidad y durabilidad para operaciones 24/7.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
    specs: ["Doble Reach", "Asiento ergonómico", "Luces LED"]
  },
  {
    id: 5,
    title: "Hyster J30XN",
    price: "Consultar",
    category: "Eléctrico",
    description: "Bajo costo de mantenimiento y alto rendimiento operativo.",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=800",
    specs: ["Capacidad: 1.5 Ton", "Llantas sólidas", "IP54"]
  },
  {
    id: 6,
    title: "BYD ECB20",
    price: "Consultar",
    category: "Eléctrico",
    description: "Innovación con batería de Hierro-Fosfato garantizada por 8 años.",
    image: "https://images.unsplash.com/photo-1519003300449-424ad040507b?auto=format&fit=crop&q=80&w=800",
    specs: ["Carga total en 1h", "Cero emisiones", "Capacidad: 2.0 Ton"]
  },
  // 6 COMBUSTIÓN
  {
    id: 7,
    title: "Hyster H50FT - Combustión",
    price: "Consultar",
    category: "Combustión",
    description: "Caballo de batalla a GLP para aplicaciones industriales pesadas.",
    image: "https://images.unsplash.com/photo-1519003300449-424ad040507b?auto=format&fit=crop&q=80&w=800",
    specs: ["Motor: GLP", "Capacidad: 2.5 Ton", "Torre Triple"]
  },
  {
    id: 8,
    title: "CAT DP30N Diesel",
    price: "Consultar",
    category: "Combustión",
    description: "Potencia Diesel inigualable para exteriores y carga pesada.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    specs: ["Capacidad: 3.0 Ton", "Motor Industrial", "Enfriamiento HD"]
  },
  {
    id: 9,
    title: "Mitsubishi FG25N",
    price: "Consultar",
    category: "Combustión",
    description: "Suavidad operativa y bajo consumo de combustible GLP.",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=800",
    specs: ["Capacidad: 2.5 Ton", "Frenos de disco", "Sistema PDS"]
  },
  {
    id: 10,
    title: "Komatsu FG25T-16",
    price: "Consultar",
    category: "Combustión",
    description: "Fiabilidad japonesa probada en las condiciones más duras.",
    image: "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=800",
    specs: ["Doble Filtro Aire", "Capacidad: 2.5 Ton", "GLP/Gasolina"]
  },
  {
    id: 11,
    title: "Doosan G25P-7",
    price: "Consultar",
    category: "Combustión",
    description: "Excelente visibilidad y confort para turnos largos.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
    specs: ["Frenos bañados en aceite", "Bajas emisiones", "Eco-Mode"]
  },
  {
    id: 12,
    title: "Manitou MSI 30 Todo Terreno",
    price: "Consultar",
    category: "Combustión",
    description: "El rey de los terrenos difíciles y la construcción.",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=800",
    specs: ["4x4", "Capacidad: 3.0 Ton", "Motor Diesel Turbo"]
  }
];
