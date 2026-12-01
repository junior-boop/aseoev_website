import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import Container from "../composant/Container"
import Cta from "../composant/Cta"
import EventCard from "../composant/EventCard"
import PageHeader from "../composant/PageHeader"

const evenements = [
    {
        title: "Journée de sensibilisation à la protection de l'enfance",
        date: "12 Jan 2027",
        location: "Abidjan",
        url: "/evenements/1",
    },
    {
        title: "Collecte de fournitures scolaires",
        date: "28 Fév 2027",
        location: "Abidjan",
        url: "/evenements/2",
    },
    {
        title: "Gala de soutien annuel ASEOEV",
        date: "15 Mars 2027",
        location: "Abidjan",
        url: "/evenements/3",
    },
    {
        title: "Visite des centres d'accueil partenaires",
        date: "9 Avr 2027",
        location: "Yamoussoukro",
        url: "/evenements/4",
    },
    {
        title: "Atelier d'accompagnement psychosocial",
        date: "3 Mai 2027",
        location: "Abidjan",
        url: "/evenements/5",
    },
    {
        title: "Journée portes ouvertes bénévoles",
        date: "21 Juin 2027",
        location: "Bouaké",
        url: "/evenements/6",
    },
]

export default function Evenements() {
    return (
        <div>
            <PageHeader
                title="Événements"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Événements" },
                ]}
            />

            <Banner title="Venez vivre nos actions aux côtés des enfants" image={bannerImage.src} />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                        <h2 className="anton uppercase text-black text-2xl lg:text-4xl">
                            Nos prochains événements
                        </h2>
                        <p className="font-inter text-sm lg:text-base text-gray-500">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                        {evenements.map((evenement, key) => (
                            <EventCard key={key} {...evenement} />
                        ))}
                    </div>
                </Container>
            </section>

            <Cta />
        </div>
    )
}
