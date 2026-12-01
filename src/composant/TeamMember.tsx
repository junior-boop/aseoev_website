interface TeamMemberProps {
    name: string
    role: string
    image?: string
}

export default function TeamMember({ name, role, image }: TeamMemberProps) {
    return (
        <div className="flex flex-col gap-4">
            <div
                className="w-full aspect-square bg-gray-200 bg-cover bg-center"
                style={{ backgroundImage: image ? `url(${image})` : undefined }}
            />
            <div>
                <p className="font-inter font-bold text-black text-base">{name}</p>
                <p className="font-inter text-sm text-gray-500">{role}</p>
            </div>
        </div>
    )
}
