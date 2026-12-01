import Container from "./Container"

interface ImageTextProps {
    image?: string
    title: string
    paragraphs: string[]
    imagePosition?: "left" | "right" | "top"
}

export default function ImageText({ image, title, paragraphs, imagePosition = "left" }: ImageTextProps) {
    if (imagePosition === "top") {
        return (
            <section className="py-16 lg:py-24">
                <Container>
                    <div className="flex flex-col gap-8 lg:gap-12">
                        <div
                            className="aspect-video bg-gray-200 bg-cover bg-center"
                            style={{ backgroundImage: image ? `url(${image})` : undefined }}
                        />

                        <div className="flex flex-col gap-6 max-w-170">
                            <p className="font-inter font-bold text-black text-xl lg:text-2xl leading-snug">
                                {title}
                            </p>
                            {paragraphs.map((text, key) => (
                                <p key={key} className="font-inter text-sm lg:text-base text-gray-600">
                                    {text}
                                </p>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        )
    }

    const isRight = imagePosition === "right"

    return (
        <section className="py-16 lg:py-24">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    <div
                        className={`aspect-square bg-gray-200 bg-cover bg-center ${isRight ? "lg:order-2" : ""}`}
                        style={{ backgroundImage: image ? `url(${image})` : undefined }}
                    >
                    </div>

                    <div className={`flex flex-col gap-6 ${isRight ? "lg:order-1" : ""}`}>
                        <p className="font-inter font-bold text-black text-xl lg:text-2xl leading-snug">
                            {title}
                        </p>
                        {paragraphs.map((text, key) => (
                            <p key={key} className="font-inter text-sm lg:text-base text-gray-600">
                                {text}
                            </p>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    )
}
