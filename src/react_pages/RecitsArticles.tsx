import bannerImage from "../assets/image_test.jpeg"
import Banner from "../composant/Banner"
import BlogCard from "../composant/BlogCard"
import Container from "../composant/Container"
import Cta from "../composant/Cta"
import Impact from "../composant/Impact"
import PageHeader from "../composant/PageHeader"

const articles = [
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/1",
        urlTitle: "Voir l'article",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/2",
        urlTitle: "Voir l'article",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/3",
        urlTitle: "Voir l'article",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/4",
        urlTitle: "Voir l'article",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/5",
        urlTitle: "Voir l'article",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/6",
        urlTitle: "Voir l'article",
    },
]

export default function RecitsArticles() {
    return (
        <div>
            <PageHeader
                title="Récits & articles"
                breadcrumbs={[
                    { label: "Accueil", href: "/" },
                    { label: "Nos actions" },
                    { label: "Récits & articles" },
                ]}
            />

            <Banner title="Des histoires qui donnent du sens à notre engagement" image={bannerImage.src} />

            <section className="py-16 lg:py-24">
                <Container>
                    <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                        <h2 className="anton uppercase text-black text-2xl lg:text-4xl">
                            Récits & articles
                        </h2>
                        <p className="font-inter text-sm lg:text-base text-gray-500">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                        {articles.map((article, key) => (
                            <BlogCard key={key} {...article} />
                        ))}
                    </div>
                </Container>
            </section>

            <Impact />

            <Cta />
        </div>
    )
}
