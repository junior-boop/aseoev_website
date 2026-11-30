import Container from "./Container"

export default function Cta() {
    return (
        <section className="flex bg-yellow-400 py-12 lg:py-0 lg:items-center lg:h-50">
            <Container>
                <div className="flex flex-col items-center text-center gap-2">
                    <h2 className="anton uppercase text-black text-2xl lg:text-3xl">
                        Prêt à vous engager à nos côtés ?
                    </h2>
                    <p className="font-inter font-semibold text-black text-sm lg:text-base">
                        Chaque contribution, financière ou humaine, renforce nos actions.
                    </p>
                    <a href="/don" className="mt-2 px-8 py-3 rounded-full bg-black text-yellow-400 text-sm font-semibold">
                        Faites un don
                    </a>
                </div>
            </Container>
        </section>
    )
}
