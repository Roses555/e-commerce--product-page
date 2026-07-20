"use client"
import {useState} from "react";
import Nav from "./components/Nav";
import {CartItem} from "@/types";
import Product from "./components/Product";

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  return (
    <div className = " bg-white text-black min-h-screen font-sans">
      <Nav cart = {cart} setCart = {setCart}/>
      <Product setCart= {setCart}/>
    </div>
  )
}