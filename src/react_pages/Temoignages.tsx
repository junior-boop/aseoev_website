import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import BlogCard from "../composant/BlogCard"
import Container from "../composant/Container"
import Cta from "../composant/Cta"
import PageHeader from "../composant/PageHeader"

const temoignages = [
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/1",
        urlTitle: "Lire le témoignage",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/2",
        urlTitle: "Lire le témoignage",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/3",
        urlTitle: "Lire le témoignage",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/4",
        urlTitle: "Lire le témoignage",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/5",
        urlTitle: "Lire le témoignage",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/temoignages/6",
        urlTitle: "Lire le témoignage",
    },
]

export default function Temoignages() {
    return (
        <div>
            <PageHeader
                title="Témoignages"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Nos actions" },
                    { label: "Témoignages" },
                ]}
            />

            <Banner title="Des voix qui racontent l'impact de notre engagement" image={bannerImage.src} />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                        <h2 className="anton uppercase text-black text-2xl lg:text-4xl">
                            Ce qu'ils en disent
                        </h2>
                        <p className="font-inter text-sm lg:text-base text-gray-500">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                        {temoignages.map((temoignage, key) => (
                            <BlogCard key={key} {...temoignage} />
                        ))}
                    </div>
                </Container>
            </section>

            <Cta />
        </div>
    )
}
