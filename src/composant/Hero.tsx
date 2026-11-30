import { useState } from "react"
import { LucideCornerUpRight, RiArrowRightLine } from "./icons"
import Container from "./Container"
import MobileSlider from "./MobileSlider"

const slides = [0, 1, 2, 3]

export default function Hero() {
    const [active, setActive] = useState(0)

    return (
        <section className="relative lg:bg-transparent">
            <div className="lg:block absolute inset-x-0 top-0 h-[95%] lg:h-180 bg-black" />

            <Container className="pt-20 lg:pt-20">
                <div className="relative flex flex-col lg:flex-row gap-8 lg:gap-0 items-start px-4 lg:pl-0 lg:pr-0 pt-10 pb-10 lg:pb-25">
                    <div className="flex-1 flex flex-col gap-6 lg:gap-8 lg:py-10 lg:pr-10">
                        <h1 className="anton uppercase text-white text-[40px] leading-[1.15] lg:text-[64px]">
                            Chaque enfant mérite d'être aimé, protégé et accompagné, quelle que soit son histoire
                        </h1>
                        <p className="font-inter font-bold text-white text-base lg:text-xl w-full lg:w-[75%]">
                            Nous encadrons les orphelins et les enfants vulnérables pour leur offrir les moyens de construire leur avenir.
                        </p>
                        <div className="flex flex-col lg:flex-row lg:items-center gap-6 pt-2">
                            <a href="/don" className="px-8 py-3 rounded-full bg-yellow-400 text-black text-sm text-center font-semibold">
                                Faire un don
                            </a>
                            <a href="/nos-actions" className="flex items-center gap-2 text-white text-sm font-medium hover:text-yellow-400">
                                Découvrir nos actions <LucideCornerUpRight className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                    <div className="hidden lg:block relative -mx-4 lg:mx-0 bg-gray-200 w-[320px] lg:w-110 aspect-3/4.5">
                        <div className="w-[320px] lg:w-110 aspect-3/4.5 bg-gray-200" />
                        <div className="absolute left-6 lg:left-10 bottom-4 lg:bottom-6 flex items-center gap-2">
                            {slides.map((_, key) => (
                                <button
                                    key={key}
                                    onClick={() => setActive(key)}
                                    aria-label={`Aller à la diapositive ${key + 1}`}
                                    className={`rounded-full transition-all duration-200 ${active === key ? "w-2.5 h-2.5 bg-white" : "w-2 h-2 bg-gray-400"}`}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </Container>

            <MobileSlider />
        </section>
    )
}
