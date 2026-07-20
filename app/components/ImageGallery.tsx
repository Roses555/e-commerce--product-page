"use client"
import {PRODUCT_IMAGES, THUMBNAILS} from "@/types";
 export default function ImageGallery({selected, setSelected, onLightbox}: any) {
    return(
        <div>
            <img
            src= {PRODUCT_IMAGES[selected]}
            onClick={() => window.innerWidth >= 768 && onLightbox()}
            className="rounded-2xl cursor-pointer mb-6 md:cursor-zoom-in"/>

            <div className= "grid grid-cols-4 gap-6">
                {THUMBNAILS.map((thumb, i)=>(
                    <img
                    key={i}
                    src={thumb}
                    onClick={()=> setSelected(i)}
                    className={`rounded-xl cursor-pointer hover:opacity-60 ${selected===i?'border-2 border-orange-500 opacity-60':'border-transparent'}`}/>
                ))}
            </div>
        </div>
    )
 }