import { useState } from "react"
import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import Container from "../composant/Container"
import PageHeader from "../composant/PageHeader"
import Stats from "../composant/Stats"

const montants = [10, 25, 50, 100]

const impacts = [
    "Scolariser un enfant pendant un mois",
    "Offrir des soins médicaux de base",
    "Fournir des repas équilibrés et nutritifs",
    "Financer un accompagnement psychosocial",
]

export default function Don() {
    const [frequence, setFrequence] = useState<"ponctuel" | "mensuel">("ponctuel")
    const [montant, setMontant] = useState<number | null>(50)
    const [personnalise, setPersonnalise] = useState("")

    return (
        <div>
            <PageHeader
                title="Faire un don"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Faire un don" },
                ]}
            />

            <Banner title="Votre don change une vie dès aujourd'hui" image={bannerImage.src} />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
                        <div className="flex flex-col gap-8">
                            <div>
                                <h2 className="anton uppercase text-black text-2xl lg:text-3xl">
                                    Chaque don compte
                                </h2>
                                <p className="font-inter text-sm lg:text-base text-gray-600 mt-4">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                                    tempor incididunt ut labore et dolore magna aliqua. Votre générosité
                                    permet d'offrir un avenir meilleur aux orphelins et enfants vulnérables.
                                </p>
                            </div>

                            <ul className="flex flex-col gap-4">
                                {impacts.map((impact, key) => (
                                    <li key={key} className="flex items-center gap-3 font-inter text-sm text-gray-700">
                                        <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" />
                                        {impact}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6 bg-gray-100 p-6 lg:p-10">
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setFrequence("ponctuel")}
                                    className={`flex-1 py-3 rounded-full text-sm font-semibold ${frequence === "ponctuel" ? "bg-black text-white" : "bg-white text-black border border-gray-300"}`}
                                >
                                    Don ponctuel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFrequence("mensuel")}
                                    className={`flex-1 py-3 rounded-full text-sm font-semibold ${frequence === "mensuel" ? "bg-black text-white" : "bg-white text-black border border-gray-300"}`}
                                >
                                    Don mensuel
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {montants.map((valeur) => (
                                    <button
                                        key={valeur}
                                        type="button"
                                        onClick={() => { setMontant(valeur); setPersonnalise("") }}
                                        className={`py-4 text-base font-semibold border ${montant === valeur ? "bg-yellow-400 border-yellow-400 text-black" : "bg-white border-gray-300 text-black"}`}
                                    >
                                        {valeur} €
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="personnalise" className="font-inter text-sm font-semibold text-black">Montant personnalisé</label>
                                <input
                                    id="personnalise"
                                    type="number"
                                    min={1}
                                    placeholder="Autre montant (€)"
                                    value={personnalise}
                                    onChange={(event) => { setPersonnalise(event.target.value); setMontant(null) }}
                                    className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="font-inter text-sm font-semibold text-black">Email</label>
                                <input id="email" type="email" required className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black" />
                            </div>

                            <button type="button" className="mt-2 px-8 py-4 rounded-full bg-yellow-400 text-black text-sm font-semibold">
                                Faire un don {frequence === "mensuel" ? "mensuel" : "ponctuel"} de {personnalise || montant || 0} €
                            </button>
                        </div>
                    </div>
                </Container>
            </section>

            <Stats />
        </div>
    )
}
