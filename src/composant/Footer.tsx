import Container from "./Container"
import {
    RiFacebookFill,
    RiInstagramLine,
    RiLinkedinFill,
    RiMailLine,
    RiMapPinLine,
    RiPhoneLine,
    RiTwitterXFill,
} from "./icons"

interface FooterLink {
    titre: string
    url: string
}

const aPropos: FooterLink[] = [
    { titre: "Qui nous sommes", url: "/a-propos/qui-sommes-nous" },
    { titre: "Nos engagements", url: "/a-propos/nos-engagements" },
    { titre: "Notre équipe", url: "/a-propos/notre-equipe" },
]

const nosActions: FooterLink[] = [
    { titre: "Nos domaines d'intervention", url: "/nos-actions/domaines-intervention" },
    { titre: "Témoignages", url: "/nos-actions/temoignages" },
    { titre: "Récits & articles", url: "/nos-actions/recits-articles" },
]

const reseaux = [
    { icon: RiFacebookFill, url: "https://facebook.com", label: "Facebook" },
    { icon: RiInstagramLine, url: "https://instagram.com", label: "Instagram" },
    { icon: RiTwitterXFill, url: "https://x.com", label: "X" },
    { icon: RiLinkedinFill, url: "https://linkedin.com", label: "LinkedIn" },
]

export default function Footer() {
    return (
        <footer className="bg-black text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 lg:gap-6">
                    <div className="flex flex-col gap-4">
                        <a href="/" className="flex items-center gap-3">
                            <span className="w-12.5 h-12.5 rounded-full bg-white" />
                            <span className="text-white font-semibold tracking-wide" style={{ lineHeight: 1.1 }}>ASEOEV<br/>CAMEROUN</span>
                        </a>
                        <p className="font-inter text-sm text-gray-400 max-w-80">
                            Nous encadrons les orphelins et les enfants vulnérables pour leur offrir les moyens de construire leur avenir.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            {reseaux.map(({ icon: Icon, url, label }, key) => (
                                <a
                                    key={key}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white hover:bg-yellow-400 hover:text-black transition-colors duration-200"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterColumn title="À propos" links={aPropos} />
                    <FooterColumn title="Nos actions" links={nosActions} />

                    <div className="flex flex-col gap-4">
                        <h3 className="font-inter font-semibold text-sm text-white">Contact</h3>
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-start gap-3 text-sm text-gray-400">
                                <RiMapPinLine className="w-4 h-4 mt-0.5 shrink-0" />
                                123 Avenue de la Solidarité, Abidjan
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <RiPhoneLine className="w-4 h-4 shrink-0" />
                                <a href="tel:+2250000000000" className="hover:text-yellow-400">+225 00 00 00 00 00</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <RiMailLine className="w-4 h-4 shrink-0" />
                                <a href="mailto:contact@aseoev.org" className="hover:text-yellow-400">contact@aseoev.org</a>
                            </li>
                        </ul>
                        <a href="/don" className="mt-2 px-6 py-2 rounded-full bg-yellow-400 text-black text-sm text-center font-semibold w-fit">
                            Faire un don
                        </a>
                    </div>
                </div>

                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-4 mt-14 pt-6 border-t border-white/10">
                    <p className="font-inter text-xs text-gray-500">
                        © {new Date().getFullYear()} ASEOEV. Tous droits réservés.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="/mentions-legales" className="font-inter text-xs text-gray-500 hover:text-yellow-400">Mentions légales</a>
                        <a href="/confidentialite" className="font-inter text-xs text-gray-500 hover:text-yellow-400">Politique de confidentialité</a>
                    </div>
                </div>
            </Container>
        </footer>
    )
}

function FooterColumn({ title, links }: { title: string, links: FooterLink[] }) {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="font-inter font-semibold text-sm text-white">{title}</h3>
            <ul className="flex flex-col gap-3">
                {links.map((link, key) => (
                    <li key={key}>
                        <a href={link.url} className="font-inter text-sm text-gray-400 hover:text-yellow-400">
                            {link.titre}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
