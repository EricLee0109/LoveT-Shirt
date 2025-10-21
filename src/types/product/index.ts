

interface TProduct {
    id: string;
    image: string;
    title: string;
    price: number;
    badge?: string;
    colors: TProductColor[];
}

interface TProductColor {
    name: string;
    hex: string;
}

export { type TProductColor, type TProduct }