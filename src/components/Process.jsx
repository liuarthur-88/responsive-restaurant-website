import img1 from '@/assets/img/process1.png';
import img2 from '@/assets/img/process2.png';
import img3 from '@/assets/img/process3.png';
import { cn } from '@/lib/utils';
import { ProcessCard } from '@/layouts/ProcessCard';

const processSteps = [
    {
        img: img1,
        title: "Easy to Order",
        desc: "You only need a few steps to complete your order",
    },
    {
        img: img2,
        title: "Fastest Delivery",
        desc: "Delivery that is always on time",
    },
    {
        img: img3,
        title: "Best Quality",
        desc: "Not only the best quality but also the best price",
    },
];

export const Process = () => {
    return (
        <section id="process" className={cn(
            "bg-white dark:bg-black text-black dark:text-white",
            "py-10px-5 lg:px-14 transision-colors duration-300"
        )}>
            <div className="text-center mb-12">
                <p className='text-orange-500 font-medium uppercase tracking-wider mb-2'>Our Services</p>
                <h2 className='text-3xl md:text-4xl font-bold'>Why You Should Choose Us</h2>
            </div>

            <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-center'>
                {processSteps.map((step, index) => (
                    <ProcessCard key={index} {...step} />
                ))}
            </div>
        </section>
        
    )
}