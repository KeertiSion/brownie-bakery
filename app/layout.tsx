import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/layout/site-shell";
import { CartProvider } from "@/components/cart/cart-context";
export const metadata: Metadata = { title: "Brownie Bakery | Freshly Baked Happiness", description: "Small-batch cakes, brownies and handcrafted desserts from Sion, Mumbai." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><CartProvider><Header />{children}<Footer /></CartProvider></body></html>; }
