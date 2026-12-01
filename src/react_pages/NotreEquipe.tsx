import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import Container from "../composant/Container"
import Cta from "../composant/Cta"
import PageHeader from "../composant/PageHeader"
import TeamMember from "../composant/TeamMember"

const equipe = [
    { nom: "Prénom Nom", role: "Présidente" },
    { nom: "Prénom Nom", role: "Secrétaire générale" },
    { nom: "Prénom Nom", role: "Trésorier" },
    { nom: "Prénom Nom", role: "Responsable terrain" },
    { nom: "Prénom Nom", role: "Coordinatrice sociale" },
    { nom: "Prénom Nom", role: "Responsable communication" },
]

export default function NotreEquipe() {
    return (
        <div>
            <PageHeader
                title="Notre équipe"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "À propos" },
                    { label: "Notre équipe" },
                ]}
            />

            <Banner title="Des visages engagés derrière chaque action" image={bannerImage.src} />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                        <h2 className="anton uppercase text-black text-3xl lg:text-4xl">
                            Les visages de notre engagement
                        </h2>
                        <p className="font-inter text-sm lg:text-base text-gray-500">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8 mt-12">
                        {equipe.map((membre, key) => (
                            <TeamMember key={key} name={membre.nom} role={membre.role} />
                        ))}
                    </div>
                </Container>
            </section>

            <Cta />
        </div>
    )
}
