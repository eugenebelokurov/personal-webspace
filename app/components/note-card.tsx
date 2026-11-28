import Link from "next/link"
import Image from "next/image"

interface NoteCardProps {
    href: string,
    title: string,
    dateCreated: string,
    cover?: string,
}

export default function NoteCard({ href, title, dateCreated, cover }: NoteCardProps) {
    return (
        <Link
            href={href}
            className="flex flex-row gap-2"
        >
            <div className="flex flex-col gap-2">
                <p className="ital">{title}</p>
                <p className="text-[#72726E]">{dateCreated}</p>
            </div>
            {cover && 
            <Image
                src={cover}
                width={150}
                height={150}
                alt="cover"
            />}
        </Link>
    )
}