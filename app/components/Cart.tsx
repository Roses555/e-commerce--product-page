
"use client"
import {Trash2} from "lucide-react";
import {CartItem} from "@/types";
type CartProps = {
    cart: CartItem[];
    setCart : (cart:CartItem[])=> void;
}
export default function Cart ({ cart, setCart}: CartProps) {
    const total = cart.reduce((sum, item)=> sum+item.price*item.quantity,0);
    const removeItem = (id:number)=>{
        setCart (cart.filter(item=>item.id!==id));
    }
    return(
    <div className="absolute top-14 right-0 md:right-0 w-[360px] bg-white rounded-lg shadow-2xl z-40"
    onClick={(e)=>e.stopPropagation()}>
        <div className ="p-6 border-b border-gray-200">
            <h3 className="font-bold text-lg">Cart</h3>
        </div>

        <div className= "p-6 min-h-[190px]">
            {cart.length===0?(
                <p className="text-gray-500 font-bold text-center mt-12">Your cart is empty.</p>
            ):
                <div className="flex flex-col gap-6">
                    {cart.map(item =>(
                        <div key ={item.id} className ="flex items-center gap-4">
                            <img src ={item.image} className ="w-14 h-14 rounded-md" alt={item.name}/>

                            <div className="flex-1 text-gray-500">
                                <p className="truncate">{item.name}</p>
                                <p>
                                    ${item.price.toFixed(2)} X {item.quantity}
                                    <span className="font-bold text-black ml-2">
                                        ${(item.price*item.quantity).toFixed(2)}
                                    </span>
                                </p>
                            </div>

                            <Trash2 onClick={()=> removeItem(item.id)}
                            className="text-gray-400 hover:text-black cursor-pointer" size={20}/>
                        </div>
                    ))}
                    <button className ="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-4 rounded-lg mt-2 transition">
                        Checkout
                    </button>
                </div>
            } 
            )
        </div>
    </div>
)
}
    