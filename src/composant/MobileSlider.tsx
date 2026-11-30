const slides = [0, 1, 2, 3]

export default function MobileSlider() {
    return (
        <div className="relative lg:hidden mt-24 overflow-hidden">
            <div className="flex w-max gap-4 pl-4 animate-marquee hover:[animation-play-state:paused]">
                {[...slides, ...slides].map((_, key) => (
                    <div key={key} className="shrink-0 w-[320px] aspect-3/4.5 bg-gray-200" />
                ))}
            </div>
        </div>
    )
}
