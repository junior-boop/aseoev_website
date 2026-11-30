import Container from "./Container"

const stats = [
    {
        number: "00",
        title: "decoration text",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        number: "00",
        title: "decoration text",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        number: "00",
        title: "decoration text",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
]

export default function Stats() {
    return (
        <section className="py-24 lg:py-24">
            <Container>
                <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                    <h2 className="anton uppercase text-black text-3xl lg:text-4xl">
                        Nos actions en chiffre
                    </h2>
                    <p className="font-inter text-sm lg:text-base text-gray-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                        commodo consequat.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                    {stats.map((stat, key) => (
                        <div key={key} className="flex flex-col gap-8 bg-gray-200 p-8">
                            <div>
                                <span className=" text-black text-7xl lg:text-8xl">{stat.number}</span>
                                <h3 className="font-inter font-bold text-black text-base">{stat.title}</h3>
                            </div>
                            <p className="font-inter text-sm text-gray-600">{stat.text}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    )
}
