import img from '@/assets/img/order.png'
import { cn } from '@/lib/utils'

export const GetApp = () => {
    return (
        <section className='dark:bg-black py-10 transition-colors duration-300'>
            <div className='bg-orange-100 dark:bg-[#1f1d2b] py-16 px-6 lg:px-20 rounded-3xl mx-4 lg:mx-14'>
                <div className='grid md:grid-cols-2 items-center gap-10'>
                    {/* Left Content */}
                    <div>
                        <h4 className='text-orange-500 font-semibold uppercase mb-2'>Our App</h4>
                        <h2 className='text-3xl md:text-4xl font-bold text-grey-900 dark:text-white mb-4'>
                            Best way to order food
                        </h2>
                        <p className='text-gray-700 dark:text-gray-300 mb-6'>
                            Discover the best food from all over the world!
                        </p>
                        <button className={cn(
                            "bg-orange-500 text-white font-medium",
                            "px-6 py-3 rounded-full shadow hover:bg-orange-600 transition"
                        )}>
                            Get App
                        </button>
                    </div>

                    {/* Right Content */}
                    <div className="flex justify-center">
                        <img 
                            src={img} 
                            alt="App Preview" 
                            className="w-[280px] md:w-[320px] drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}