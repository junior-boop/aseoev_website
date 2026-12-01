import Banner from "../composant/Banner"
import Container from "../composant/Container"
import { RiMailLine, RiMapPinLine, RiPhoneLine } from "../composant/icons"
import PageHeader from "../composant/PageHeader"

export default function Contact() {
    return (
        <div>
            <PageHeader
                title="Contactez-nous"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Contact" },
                ]}
            />

            <Banner title="Parlons ensemble de votre engagement à nos côtés" />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
                        <div className="flex flex-col gap-8">
                            <div>
                                <h2 className="anton uppercase text-black text-2xl lg:text-3xl">
                                    Nos coordonnées
                                </h2>
                                <p className="font-inter text-sm lg:text-base text-gray-600 mt-4">
                                    Une question, un partenariat, une envie de nous rejoindre ? Notre équipe vous répond avec plaisir.
                                </p>
                            </div>

                            <ul className="flex flex-col gap-5">
                                <li className="flex items-start gap-3 font-inter text-sm text-gray-600">
                                    <RiMapPinLine className="w-5 h-5 mt-0.5 shrink-0 text-black" />
                                    123 Avenue de la Solidarité, Abidjan
                                </li>
                                <li className="flex items-center gap-3 font-inter text-sm text-gray-600">
                                    <RiPhoneLine className="w-5 h-5 shrink-0 text-black" />
                                    <a href="tel:+2250000000000" className="hover:text-black">+225 00 00 00 00 00</a>
                                </li>
                                <li className="flex items-center gap-3 font-inter text-sm text-gray-600">
                                    <RiMailLine className="w-5 h-5 shrink-0 text-black" />
                                    <a href="mailto:contact@aseoev.org" className="hover:text-black">contact@aseoev.org</a>
                                </li>
                            </ul>
                        </div>

                        <form className="flex flex-col gap-6 bg-gray-100 p-6 lg:p-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="nom" className="font-inter text-sm font-semibold text-black">Nom complet</label>
                                    <input id="nom" name="nom" type="text" required className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="font-inter text-sm font-semibold text-black">Email</label>
                                    <input id="email" name="email" type="email" required className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="sujet" className="font-inter text-sm font-semibold text-black">Sujet</label>
                                <input id="sujet" name="sujet" type="text" required className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="font-inter text-sm font-semibold text-black">Message</label>
                                <textarea id="message" name="message" rows={5} required className="bg-white border border-gray-300 px-4 py-3 text-sm font-inter focus:outline-none focus:border-black resize-none" />
                            </div>

                            <button type="submit" className="self-start px-8 py-3 rounded-full bg-yellow-400 text-black text-sm font-semibold">
                                Envoyer le message
                            </button>
                        </form>
                    </div>
                </Container>
            </section>
        </div>
    )
}
