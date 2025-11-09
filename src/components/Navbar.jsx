import { ShoppingCart, Soup } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    return (
        <header className={cn(
            "bg-white dark:bg-gray-900 text-black dark:text-white",
            "flex items-center justify-between py-4 px-5 lg:px-14",
            "transition-colors duration-300"
            )}
        >
            {/* Logo */}
            <div className="flex items-center gap-1.5 text-2xl font-bold text-orange-500">
                <Soup size={20}/>
                <span>A Day Soup Delight</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8 font-medium">                
                <a href="#" className="hover:text-orange-400 transition">Home</a>
                <a href="#" className="hover:text-orange-400 transition">Restaurant</a>
                <a href="#" className="hover:text-orange-400 transition">Foods</a>
                <a href="#" className="hover:text-orange-400 transition">Offer</a>
                <a href="#" className="hover:text-orange-400 transition">Service</a>                
            </nav>

            {/* Cart and Button */}
            <div className="flex items-center space-x-4">
                <ThemeToggle />
                <button className="hidden md:flex text-orange-400 text-xl"><ShoppingCart /></button>
                <button className="bg-orange-500 hover:bg-orange-600 transition text-white py-2 px-4 rounded-full text-sm font-medium">Register Now</button>
            </div>
        </header>
    );
};