import icon1 from "../assets/svg/1.svg"
import icon2 from "../assets/svg/2.svg"
import icon3 from "../assets/svg/3.svg"
import icon4 from "../assets/svg/4.svg"

const icons = { 1: icon1, 2: icon2, 3: icon3, 4: icon4 }

interface EngagementProps {
    number: 1 | 2 | 3 | 4
    title: string
    text: string
}

export default function Engagement({ number, title, text }: EngagementProps) {
    return (
        <div className="flex flex-col lg:flex-row items-stretch bg-gray-100">
            <div className="flex items-center gap-8 p-6 lg:p-10 lg:w-85">
                <img src={icons[number].src} alt={`${number}`} className="h-12 lg:h-16 w-auto shrink-0" />
                <p className="font-inter font-bold text-black text-lg lg:text-xl leading-snug">
                    {title}
                </p>
            </div>

            <div className="flex items-center flex-1 bg-gray-200 p-6 lg:p-8">
                <p className="font-inter text-sm lg:text-base text-gray-600">
                    {text}
                </p>
            </div>
        </div>
    )
}
