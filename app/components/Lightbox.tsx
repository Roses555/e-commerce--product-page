"use client"
import {X, ChevronLeft, ChevronRight} from "lucide-react";
import {PRODUCT_IMAGES, THUMBNAILS} from "@/types";

type LightboxProps ={
    images: string[];
    selected: number;
    setSelected: (i: number)=> void;
    onClose: ()=> void;
}
export default function Lightbox ({selected, setSelected, onClose}: LightboxProps) {
    const next = () => setSelected((selected + 1)% PRODUCT_IMAGES.length);
    const prev = () => setSelected((selected- 1+ PRODUCT_IMAGES.length)% PRODUCT_IMAGES.length);

    return(
        <div className="fixed inset-0 bg-black/75 z-50 hidden md:flex items-center justify-center" onClick ={onClose}>
            <div className="relative max-w-xl" onClick={(e) => e.stopPropagation()}>
                <button onClick = {onClose} className="absolute -top-12 right-0 text-white hover:text-orange-500">
                    <X size={26}/>
                </button>
                <div className="relative">
                    <img
                    src={PRODUCT_IMAGES[selected]}
                    className="rounded-2xl w-full"/>

                    <button onClick ={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 hover:text-orange-500">
                    <ChevronLeft/>
                    </button>
                    <button onClick ={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 hover:text-orange-500">
                    <ChevronRight/>
                    </button>
                </div>
                <div className="grid grid-cols-4 gap-6 mt-8 px-12">
                    {THUMBNAILS.map((thumb, i) =>(
                        <div key={i} className="relative group">
                            <img src={thumb} onClick={() =>setSelected(i)} className= {`rounded-xl bg-white cursor-pointer ${selected===i? 'border-orange-500':''}`}/>
                            <div className={`absolute inset-0 rounded-xl ${selected===i? 'bg-white/50':'bg-white/0 group-hover: bg-white/30'}`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}