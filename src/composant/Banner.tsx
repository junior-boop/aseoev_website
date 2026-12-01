import { useEffect, useRef, useState } from "react"
import Container from "./Container"

export default function Banner({ title, image }: { title: string, image?: string }) {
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
        <section ref={sectionRef} className="relative overflow-hidden h-[550px] flex items-center">
            <div
                className="absolute left-0 right-0 -z-20 bg-gray-700 bg-cover bg-top"
                style={{
                    backgroundImage: image ? `url(${image})` : undefined,
                    top: "-20%",
                    height: "170%",
                    transform: `translateY(${offset}px)`,
                }}
            />
            <div className="absolute inset-0 -z-10 bg-black/40" />

            <Container className="h-[80%] flex items-end-safe">
                <h1 className="anton uppercase text-white text-4xl lg:text-6xl w-[90%] lg:w-[60%] leading-snug">
                    {title}
                </h1>
            </Container>
        </section>
    )
}
