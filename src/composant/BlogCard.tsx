import { RiArrowRightLine } from "./icons"

interface BlogCardProps {
    title?: string
    subtitle?: string
    imageSrc?: string
    imageAlt?: string
    url?: string
    urlTitle?: string
}

export default function BlogCard({
    title = "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    subtitle = "Nulla commodo interdum tincidunt. Donec elementum massa et ligul vari",
    imageSrc,
    imageAlt = "images",
    url = "/",
    urlTitle = "Voir l'article",
}: BlogCardProps) {
    const shortSubtitle = subtitle.length > 68 ? subtitle.substring(0, 69) + "..." : subtitle

    return (
        <div className="flex flex-col gap-3 items-start bg-gray-100">
            <a href={url} className="block w-full aspect-4/3">
                {imageSrc ? (
                    <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gray-200" />
                )}
            </a>

            <div className="px-4 sm:px-6 pb-6 w-full">
                <a href={url} className="flex flex-col mt-4 justify-between w-full sm:h-62.5">
                    <span className="flex flex-col gap-4">
                        <span className="font-inter font-bold hover:underline text-lg lg:text-xl leading-[1.1]">
                            {title}
                        </span>
                        <span className="font-inter text-base text-gray-600 leading-[1.1]">
                            {shortSubtitle}
                        </span>
                    </span>

                    <span className="flex gap-4 items-center hover:underline mt-4 font-bold text-gray-700">
                        <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-600 hover:bg-gray-900 text-white">
                            <RiArrowRightLine className="w-6 h-6" />
                        </span>
                        {urlTitle}
                    </span>
                </a>
            </div>
        </div>
    )
}
