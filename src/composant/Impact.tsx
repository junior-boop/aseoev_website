import { useEffect, useRef, useState } from "react"
import Container from "./Container"

export default function Impact({ image }: { image?: string }) {
    const sectionRef = useRef<HTMLElement>(null)
    const [offset, setOffset] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const el = sectionRef.current
            if (!el) return
            setOffset(el.getBoundingClientRect().top * 0.3)
        }
        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <section ref={sectionRef} className="relative overflow-hidden h-195 flex items-center">
            <div
                className="absolute left-0 right-0 -z-20 bg-gray-700 bg-cover bg-center"
                style={{
                    backgroundImage: image ? `url(${image})` : undefined,
                    top: "-20%",
                    height: "140%",
                    transform: `translateY(${offset}px)`,
                }}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/60 to-black" />

            <Container className="h-[80%] flex items-end-safe ">
                <div className="max-w-2xl">
                    <h2 className="anton uppercase text-white text-3xl lg:text-5xl leading-tight">
                        Derrière chaque sourire,<br />un enfant qui compte sur vous
                    </h2>
                    <p className="font-inter text-white text-sm lg:text-base mt-6">
                        Votre soutien permet de scolariser, nourrir, soigner et accompagner des orphelins et des enfants vulnérables. Chaque don devient un cahier, un repas, une consultation ou un moment d'écoute. Ensemble, offrons-leur la stabilité et l'espoir dont ils ont besoin pour grandir.
                    </p>
                    <a href="/don" className="inline-block mt-8 px-8 py-3 rounded-full bg-yellow-400 text-black text-sm text-center font-semibold">
                        Faire un don
                    </a>
                </div>
            </Container>
        </section>
    )
}
