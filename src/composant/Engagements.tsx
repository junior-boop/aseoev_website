import Container from "./Container"
import Engagement from "./Engagement"

const engagements = [
    {
        number: 1 as const,
        titre: "Titre de l'engagement",
        texte: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
        number: 2 as const,
        titre: "Titre de l'engagement",
        texte: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
        number: 3 as const,
        titre: "Titre de l'engagement",
        texte: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    },
    {
        number: 4 as const,
        titre: "Titre de l'engagement",
        texte: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt, neque porro quisquam est.",
    },
]

export default function Engagements() {
    return (
        <section className="py-16 lg:py-24">
            <Container>
                <div className="flex flex-col gap-8">
                    {engagements.map((engagement) => (
                        <Engagement key={engagement.number} number={engagement.number} title={engagement.titre} text={engagement.texte} />
                    ))}
                </div>
            </Container>
        </section>
    )
}
