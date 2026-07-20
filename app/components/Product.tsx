
"use client"
import {useState} from "react";
import ImageGallery from "./ImageGallery";
import { CartItem, PRODUCT_IMAGES, THUMBNAILS} from "@/types";
import {ShoppingCart, Minus, Plus} from "lucide-react";
import Lightbox from "./Lightbox";

const PRODUCT = {
    id:1,
    company:"SNEAKER COMPANY",
    name:"Fall Limited Edition Sneakers",
    description:"These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
    price:125.00,
    originalPrice:250.00,
    discount:50
}
export default function Product ({setCart}:{setCart: any}) {
    const [quantity, setQuantity]= useState(0);
    const [selectedImage, setSelectedImage] = useState(0);
    const [showLightbox, setShowLightbox] = useState(false);
    const addToCart = ()=>{
        if (quantity ===0) return;
        setCart((prev:CartItem[]) =>{
            const existing = prev.find(item=> item.id===PRODUCT.id);
            if(existing) {
                return prev.map(item =>
                    item.id===PRODUCT.id?{...item, quantity: item.quantity+quantity}:item
                )
            }
            return[... prev, {...PRODUCT, quantity, image:THUMBNAILS[0]}]
             
        }     
        );
        setQuantity(0);
    }



return (
    <main className = "max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-16">
        <ImageGallery
        selected={selectedImage}
        setSelected= {setSelectedImage}
        onLightbox = {()=> setShowLightbox(true)}
        />

        <div className ="flex flex-col justify-center mt-10 md:mt-0">
            <p className="text-gray-500 font-bold tracking-[0.2em] text-xs uppercase mb-4">{PRODUCT.company}</p>
            <h2 className= "text-5xl font-bold leading-tight text-gray-900 mb-8">{PRODUCT.name}</h2>
            <p className ="text-gray-500 leading-7 mb-6">{PRODUCT.description}</p>

            <div className= "flex items-center gap-4 mb-2">
                <p className="text-3xl font-bold text-gray-900">${PRODUCT.price.toFixed(2)}</p>
                <span className= "bg-gray-900 text-white px-2 py-1 rounded-md text-sm font-bold">{PRODUCT.discount}%</span>
            </div>
            <p className= "text-gray-400 line-through font-bold mb-8">${PRODUCT.originalPrice.toFixed(2)}</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 w-full sm-w-36">
                    <Minus onClick={()=> setQuantity(q=>Math.max(0, q-1))} className="text-orange-500 cursor-pointer hover:opacity-50"  size={14}/>
                       
                        <span className="font-bold text-gray-900">{quantity}</span>
                        
                        <Plus onClick={()=> setQuantity(q=> q+1)} className="text-orange-500 cursor-pointer hover:opacity-50"size={14}/>
                            
                </div>
                <button onClick ={addToCart} className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-orange-500/200 w-full">
                    <ShoppingCart size={18}/> Add to Cart
                </button>
            </div>
        </div>
        {showLightbox && <Lightbox images={PRODUCT_IMAGES} selected= {selectedImage} onClose={()=> setShowLightbox(false)} setSelected={setSelectedImage}/>}
    </main>
)
}
