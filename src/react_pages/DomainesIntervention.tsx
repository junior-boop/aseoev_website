import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import Container from "../composant/Container"
import Cta from "../composant/Cta"
import ImageText from "../composant/ImageText"
import PageHeader from "../composant/PageHeader"

const domaines = [
    {
        titre: "Éducation & scolarisation",
        texte: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        titre: "Santé & nutrition",
        texte: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        titre: "Protection de l'enfance",
        texte: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
    {
        titre: "Accompagnement psychosocial",
        texte: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
        titre: "Insertion socioprofessionnelle",
        texte: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
        titre: "Activités culturelles & sportives",
        texte: "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
    },
]

export default function DomainesIntervention() {
    return (
        <div>
            <PageHeader
                title="Nos domaines d'intervention"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Nos actions" },
                    { label: "Nos domaines d'intervention" },
                ]}
            />

            <Banner title="Des actions concrètes dans chaque domaine de la vie d'un enfant" image={bannerImage.src} />

            <ImageText
                imagePosition="left"
                title="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                paragraphs={[
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
                    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
                ]}
            />

            <section className="py-16 lg:py-24 bg-gray-100">
                <Container>
                    <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                        <h2 className="anton uppercase text-black text-3xl lg:text-4xl">
                            Nos domaines d'intervention
                        </h2>
                        <p className="font-inter text-sm lg:text-base text-gray-500">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                        {domaines.map((domaine, key) => (
                            <div key={key} className="flex flex-col gap-4 bg-white p-8">
                                <div className="w-14 h-14 bg-gray-200" />
                                <h3 className="font-inter font-bold text-black text-base">{domaine.titre}</h3>
                                <p className="font-inter text-sm text-gray-600">{domaine.texte}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <Cta />
        </div>
    )
}
