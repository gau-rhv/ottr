'use client'

import React from 'react';
import { motion } from "framer-motion";

// --- Types ---
interface Testimonial {
    text: string;
    image: string;
    name: string;
    role: string;
}

// --- Data (Indian developer names) ---
const testimonials: Testimonial[] = [
    {
        text: "Ottr made my prompts 10x faster and cheaper. The token savings on GPT-4o alone paid for it in a week.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Rahul Sharma",
        role: "Senior Developer, Bangalore",
    },
    {
        text: "The compression algorithm is practically magic. Quality remains exactly the same while cutting costs by over half.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Priya Nair",
        role: "AI Engineer, Mumbai",
    },
    {
        text: "My LLM pipelines are much more stable now. Ottr strips the noise and keeps only what matters.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Arjun Mehta",
        role: "CTO, Delhi",
    },
    {
        text: "Very customizable and simple to integrate. Had it running in production within an hour.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Ananya Krishnan",
        role: "ML Engineer, Hyderabad",
    },
    {
        text: "Best prompt optimizer I have ever used. The multi-model support is a game changer for our team.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Vikram Patel",
        role: "Product Manager, Pune",
    },
    {
        text: "Halved my token usage overnight. Our monthly AI spend dropped from twelve thousand to five thousand rupees.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Neha Joshi",
        role: "Startup Founder, Chennai",
    },
    {
        text: "The real-time prompt scoring gives instant feedback. It is like having an AI writing coach built in.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Karan Singh",
        role: "Prompt Engineer, Gurugram",
    },
    {
        text: "Paid for itself in three days. The ROI on Ottr is unmatched by any other dev tool I have used.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Meera Iyer",
        role: "Full Stack Developer, Kochi",
    },
    {
        text: "Our API costs dropped dramatically while output quality actually improved. Could not ask for more.",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
        name: "Aditya Rao",
        role: "Engineering Manager, Noida",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

// --- Sub-Components ---
const TestimonialsColumn = (props: {
    className?: string;
    testimonials: Testimonial[];
    duration?: number;
}) => {
    return (
        <div className={props.className}>
            <motion.ul
                animate={{
                    translateY: "-50%",
                }}
                transition={{
                    duration: props.duration || 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
            >
                {[
                    ...new Array(2).fill(0).map((_, index) => (
                        <React.Fragment key={index}>
                            {props.testimonials.map(({ text, image, name, role }, i) => (
                                <motion.li
                                    key={`${index}-${i}`}
                                    aria-hidden={index === 1 ? "true" : "false"}
                                    tabIndex={index === 1 ? -1 : 0}
                                    whileHover={{
                                        scale: 1.03,
                                        y: -8,
                                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.2)",
                                        transition: { type: "spring", stiffness: 400, damping: 17 }
                                    }}
                                    className="p-8 rounded-2xl border border-white/10 shadow-lg shadow-black/10 max-w-xs w-full bg-white/5 backdrop-blur-sm transition-all duration-300 cursor-default select-none group focus:outline-none focus:ring-2 focus:ring-white/20"
                                >
                                    <blockquote className="m-0 p-0">
                                        <p className="text-zinc-400 leading-relaxed font-normal m-0 transition-colors duration-300 text-sm">
                                            {text}
                                        </p>
                                        <footer className="flex items-center gap-3 mt-5">
                                            <img
                                                width={40}
                                                height={40}
                                                src={image}
                                                alt={`Avatar of ${name}`}
                                                className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-white/20 transition-all duration-300 ease-in-out"
                                            />
                                            <div className="flex flex-col">
                                                <cite className="font-semibold not-italic tracking-tight leading-5 text-white transition-colors duration-300 text-sm">
                                                    {name}
                                                </cite>
                                                <span className="text-xs leading-5 tracking-tight text-zinc-500 mt-0.5 transition-colors duration-300">
                                                    {role}
                                                </span>
                                            </div>
                                        </footer>
                                    </blockquote>
                                </motion.li>
                            ))}
                        </React.Fragment>
                    )),
                ]}
            </motion.ul>
        </div>
    );
};

export default function TestimonialsV2() {
    return (
        <section
            aria-labelledby="testimonials-heading"
            className="bg-transparent py-24 relative overflow-hidden"
        >
            <motion.div
                initial={{ opacity: 0, y: 50, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                    opacity: { duration: 0.8 }
                }}
                className="container px-4 z-10 mx-auto"
            >
                <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
                    <div className="flex justify-center">
                        <div className="border border-white/10 py-1 px-4 rounded-full text-xs font-semibold tracking-wide uppercase text-zinc-400 bg-white/5 transition-colors">
                            Testimonials
                        </div>
                    </div>

                    <h2 id="testimonials-heading" className="text-4xl md:text-5xl font-extrabold tracking-tight mt-6 text-center text-white transition-colors">
                        What our users say
                    </h2>
                    <p className="text-center mt-5 text-zinc-400 text-lg leading-relaxed max-w-sm transition-colors">
                        Real feedback from developers using Ottr to optimize prompts daily.
                    </p>
                </div>

                <div
                    className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden"
                    role="region"
                    aria-label="Scrolling Testimonials"
                >
                    <TestimonialsColumn testimonials={firstColumn} duration={15} />
                    <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
                    <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
                </div>
            </motion.div>
        </section>
    );
}
