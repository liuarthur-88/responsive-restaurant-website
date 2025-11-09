import { Bike, Leaf, ListOrdered, MapPin, ShoppingBasket, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import img from "@/assets/img/Hero.jpg"

export const Hero = () => {
    return (
        <section id="hero" className={cn(
            "bg-white text-black dark:bg-[#1f1d2b] dark:text-white",
            "px-5 pt-5 gap-8 min-h-screen flex flex-col-reverse items-center justify-center",
            "lg:flex-row lg:px-14 md:justify-between md:pt-0",
            "transition-colors duration-300"
        )}>
            {/* Left Content */}
            <div className="lg:w-1/2 w-full text-center lg:text-left">
                <div className="inline-flex items-center mb-4 text-orange-400 font-medium">
                    <Leaf /> People Love to Eat
                </div>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    Most <span className="text-orange-500">Delicious</span> <span>Food </span>
                    <br /> <span className="text-orange-500">Delivery</span> in Town
                </h1>

                <p className="mt-4 text-grey-600 dark:text-grey-300">Enter your address to get started.</p>

                <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                    <div className={cn(
                        "flex items-center bg-white rounded-full px-4 py-2",
                        "text-black w-full sm:m-auto"
                    )}>
                        <MapPin className="text-orange-500 mr-2"/>
                        <input 
                            type="text" 
                            placeholder="Kuala Lumpur"
                            className={cn("outline-none w-full bg-transparent",
                            "placeholder:text-sm placeholder:text-gray-400")} 
                        />
                    </div>

                    <button className={cn(
                        "bg-orange-500 hover:bg-orange-600 transition",
                        "text-white font-semibold rounded-full px-6 py-2"
                    )}>
                        Find Food
                        </button>
                </div>
            </div>

            {/* Right Content */}
            <div className="lg:w-1/2 w-full relative flex justify-center mb-10 lg:mb-0">
                <div className="relative">
                    <img 
                        src={img} 
                        alt="Delivery Boy" 
                        className={cn(
                            "rounded-full w-[350px] h-[350px]",
                            "md:w-[400px] md:h-[400px] object-cover",
                        )}
                    />
                </div>
                {/* Badges */}
                <div className={cn(
                    "absolute top-8 right-0 md:right-10 bg-white text-black",
                    "text-sm px-3 py-1 rounded-full flex items-center shadow-lg"
                )}>
                    <Truck className="text-orange-500 mr-2"/> Quality Food
                </div>
                <div className={cn(
                    "absolute bottom-10 left-0 md:left-12 bg-white text-black",
                    "text-sm px-3 py-1 rounded-full flex items-center shadow-lg"
                )}>
                    <ShoppingBasket className="text-green-500 mr-2"/> Easy to Order
                </div>
                <div className={cn(
                    "absolute bottom-6 right-0 md:right-10 bg-white text-black",
                    "text-sm px-3 py-1 rounded-full flex items-center shadow-lg"
                )}>
                    <Bike className="text-blue-500 mr-2"/> Fastest Delivery
                </div>
            </div>
        </section>
    )
}