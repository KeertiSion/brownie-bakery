export type Category = "Cakes" | "Brownies" | "Cupcakes" | "Cheesecakes" | "Custom cakes";
export type Product = { id: string; name: string; category: Category; price: number; image: string; description: string; rating?: number; popular: number; available: boolean; eggless: boolean; };
export type CartItem = { product: Product; quantity: number; size: string; eggless: boolean; message?: string };
