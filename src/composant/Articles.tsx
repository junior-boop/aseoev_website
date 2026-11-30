import BlogCard from "./BlogCard"
import Container from "./Container"

interface Article {
    title?: string
    subtitle?: string
    imageSrc?: string
    imageAlt?: string
    url?: string
    urlTitle?: string
}

const defaultArticles: Article[] = [
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/1",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/2",
    },
    {
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
        url: "/nos-actions/recits-articles/3",
    },
]

export default function Articles({ articles = defaultArticles }: { articles?: Article[] }) {
    if (articles.length <= 1) return null

    return (
        <section className="py-16 lg:py-24">
            <Container>
                <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                    <h2 className="anton uppercase text-black text-2xl lg:text-4xl">
                        Récits & articles
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                    {articles.slice(0, 3).map((article, key) => (
                        <BlogCard key={key} {...article} />
                    ))}
                </div>
            </Container>
        </section>
    )
}
