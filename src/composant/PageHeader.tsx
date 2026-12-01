import Container from "./Container"
import { RiArrowRightSLine } from "./icons"

interface Breadcrumb {
    label: string
    href?: string
}

export default function PageHeader({ title, breadcrumbs }: { title: string, breadcrumbs: Breadcrumb[] }) {
    return (
        <div>
            <div className="bg-gray-400">
                <Container>
                    <div className="flex items-center gap-2 py-3 font-inter font-bold text-xs uppercase text-black">
                        {breadcrumbs.map((crumb, key) => (
                            <span key={key} className="flex items-center gap-2">
                                {key > 0 && <RiArrowRightSLine className="w-4 h-4" />}
                                {crumb.href ? (
                                    <a href={crumb.href} className="hover:text-white">{crumb.label}</a>
                                ) : (
                                    <span>{crumb.label}</span>
                                )}
                            </span>
                        ))}
                    </div>
                </Container>
            </div>

            <div className="bg-gray-100">
                <Container>
                    <h1 className="anton uppercase text-black text-2xl lg:text-3xl py-8">
                        {title}
                    </h1>
                </Container>
            </div>
        </div>
    )
}
