import { RiMapPinLine } from "./icons"

interface EventCardProps {
    title: string
    date: string
    location: string
    imageSrc?: string
    url?: string
}

export default function EventCard({ title, date, location, imageSrc, url = "/" }: EventCardProps) {
    return (
        <a href={url} className="flex flex-col gap-3 items-start bg-gray-100">
            <div className="relative block w-full aspect-4/3">
                {imageSrc ? (
                    <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gray-200" />
                )}
                <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                    {date}
                </span>
            </div>

            <div className="px-4 sm:px-6 pb-6 w-full flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm text-gray-500 font-inter">
                    <RiMapPinLine className="w-4 h-4" /> {location}
                </span>
                <span className="font-inter font-bold text-lg leading-[1.1] hover:underline">
                    {title}
                </span>
            </div>
        </a>
    )
}
