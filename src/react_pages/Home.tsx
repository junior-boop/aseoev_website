import Articles from "../composant/Articles"
import Cta from "../composant/Cta"
import Hero from "../composant/Hero"
import Impact from "../composant/Impact"
import Stats from "../composant/Stats"

export default function Home() {
    return (
        <div>
            <Hero />
            <Stats />
            <Impact />
            <Articles />
            <Cta />
        </div>
    )
}
