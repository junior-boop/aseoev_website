import { useEffect, useState } from "react"
import { RiArrowDropDownLine, RiArrowLeftLine, RiArrowRightLine, RiCloseLargeFill, RiMenuFill } from "./icons"

interface MenuItem {
    titre: string
    url: string
}

const aPropos: MenuItem[] = [
    { titre: "Qui nous sommes", url: "/a-propos/qui-sommes-nous" },
    { titre: "Nos engagements", url: "/a-propos/nos-engagements" },
    { titre: "Notre équipe", url: "/a-propos/notre-equipe" },
]

const nosActions: MenuItem[] = [
    { titre: "Nos domaines d'intervention", url: "/nos-actions/domaines-intervention" },
    { titre: "Témoignages", url: "/nos-actions/temoignages" },
    { titre: "Récits & articles", url: "/nos-actions/recits-articles" },
]

export default function Header() {
    const [menu, setMenu] = useState(false)
    const [hidden, setHidden] = useState(false)

    useEffect(() => {
        document.body.style.overflow = menu ? "hidden" : "auto"
    }, [menu])

    useEffect(() => {
        let lastY = window.scrollY

        const handleScroll = () => {
            const y = window.scrollY
            setHidden(y > lastY && y > 100)
            lastY = y
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className="w-full fixed top-0 left-0 z-100">
            <div className={`bg-black transition-transform duration-300 ease-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
                <div className="h-16 lg:h-19 px-4 lg:px-8 flex items-center justify-between">
                    <a href="/" className="flex items-center gap-3">
                        <span className="w-12.5 h-12.5 rounded-full bg-white" />
                        <span className="text-white font-semibold tracking-wide" style={{ lineHeight : 1.1}}>ASEOEV<br/>CAMEROUN</span>
                    </a>

                    <div className="flex items-center gap-8">
                        <nav className="hidden lg:flex items-center gap-8">
                        <Dropdown title="À propos" items={aPropos} />
                        <Dropdown title="Nos actions" items={nosActions} />
                        <a href="/evenements" className="text-white text-sm hover:text-yellow-400">Événements</a>
                        <a href="/contact" className="text-white text-sm hover:text-yellow-400">Contactez-nous</a>
                    </nav>

                    <div className="hidden lg:block">
                        <a href="/don" className="px-6 py-2 rounded-full bg-yellow-400 text-black text-sm font-semibold">Faire un don</a>
                    </div>
                    </div>

                    <button onClick={() => setMenu(true)} className="lg:hidden text-white" aria-label="Ouvrir le menu">
                        <RiMenuFill className="w-7 h-7" />
                    </button>
                </div>
            </div>

            {menu && <MobileMenu onClose={() => setMenu(false)} />}
        </header>
    )
}

function Dropdown({ title, items }: { title: string, items: MenuItem[] }) {
    return (
        <div className="relative group h-full flex items-center">
            <button className="flex items-center text-white text-sm group-hover:text-yellow-400">
                {title}
                <RiArrowDropDownLine className="w-5 h-5 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <ul className="absolute -left-5 top-full bg-black divide-y divide-gray-700 min-w-55 shadow-lg p-5 w-100 origin-top opacity-0 scale-95 -translate-y-1 invisible pointer-events-none transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:visible group-hover:pointer-events-auto">
                {items.map((item, key) => (
                    <li key={key}>
                        <a href={item.url} className="block py-4 text-sm text-white hover:text-yellow-400">
                            {item.titre}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
    const [sub, setSub] = useState<"apropos" | "actions" | null>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const id = requestAnimationFrame(() => setVisible(true))
        return () => cancelAnimationFrame(id)
    }, [])

    const handleClose = () => {
        setVisible(false)
        setTimeout(onClose, 200)
    }

    return (
        <div className={`fixed inset-0 bg-black z-110 flex flex-col overflow-hidden transition-opacity duration-200 ease-out ${visible ? "opacity-100" : "opacity-0"}`}>
            <div className="flex justify-end p-4">
                <button onClick={handleClose} className="text-white" aria-label="Fermer le menu">
                    <RiCloseLargeFill className="w-6 h-6" />
                </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
                <div className={`absolute inset-0 overflow-y-auto transition-transform duration-200 ease-out ${sub === null ? "translate-x-0" : "-translate-x-full"}`}>
                    <ul className="flex flex-col divide-y divide-gray-700">
                        <li><a href="/" className="block px-8 py-5 text-white">Accueil</a></li>
                        <li>
                            <button onClick={() => setSub("apropos")} className="w-full flex justify-between items-center px-8 py-5 text-white">
                                À propos <RiArrowRightLine className="w-5 h-5" />
                            </button>
                        </li>
                        <li>
                            <button onClick={() => setSub("actions")} className="w-full flex justify-between items-center px-8 py-5 text-white">
                                Nos actions <RiArrowRightLine className="w-5 h-5" />
                            </button>
                        </li>
                        <li><a href="/evenements" className="block px-8 py-5 text-white">Événements</a></li>
                        <li><a href="/contact" className="block px-8 py-5 text-white">Contactez-nous</a></li>
                        <li className="px-8 py-5">
                            <a href="/don" className="block text-center px-6 py-4 rounded-full bg-yellow-400 text-black font-semibold">Faire un don</a>
                        </li>
                    </ul>
                </div>

                <div className={`absolute inset-0 overflow-y-auto transition-transform duration-200 ease-out ${sub !== null ? "translate-x-0" : "translate-x-full"}`}>
                    <button onClick={() => setSub(null)} className="flex items-center gap-2 px-6 py-4 text-white">
                        <RiArrowLeftLine className="w-5 h-5" /> Retour
                    </button>
                    <ul className="flex flex-col divide-y divide-gray-700">
                        {(sub === "apropos" ? aPropos : nosActions).map((item, key) => (
                            <li key={key}>
                                <a href={item.url} className="block px-8 py-5 text-white">{item.titre}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
