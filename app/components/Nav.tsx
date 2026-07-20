"use client"
import {useState, useEffect, useRef} from "react";
import {ShoppingCart} from "lucide-react";
import {CartItem} from "@/types";
import Cart from "./Cart";

export default function Nav ({cart, setCart}: {cart: CartItem[], setCart: any}){
    const [showCart, setShowCart] = useState(false);
    const cartRef =useRef<HTMLDivElement>(null);    
    const totalItems = cart.reduce((sum,item)=> sum +item.quantity, 0);

    useEffect(() => {
        function handleClickOutside(event:MouseEvent){
            if(cartRef.current &&!cartRef.current.contains(event.target as Node)){
                setShowCart(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return() => document.removeEventListener("mousedown", handleClickOutside);
    },[]);

    return (
        <nav className = "flex items-center justify-between py-6 border-gray-200 max-w-6xl mx-auto px-4">
            <div className ="flex items-center gap-12">
                <h1 className = "text-3xl font-bold">sneakers</h1>
                <div className= "hidden md:flex gap-6 text-gray-500">
                    {["Collections","Men", "Women", "About","Contact"].map(Link=>(
                        <a key={Link} href="#" className="hover:text-black hover:border-b-2 hover:border-orange-500 pb-8">
                            {Link}
                        </a>
                    ))}
                </div>
            </div>

            <div className ="flex items-center gap-6">
                <div className="relative">
                    <ShoppingCart onClick={()=> setShowCart(!showCart)} className="cursor-pointer text-gray-500 hover:text-black"/>
                        {totalItems > 0 &&(
                            <span className="absolute-top-2-right-2 bg-orange-500 text-white text-xs px-2 rounded-full">
                                {totalItems}
                            </span>

                        )}
                        {showCart && < Cart cart={cart} setCart={setCart}/>}
                </div>
                <img src="/image-avatar.png" className="w-10 rounded-full border-2 border-transparent hover:border-orange-500 cursor-pointer"/>
            </div>
        </nav>
    )
}