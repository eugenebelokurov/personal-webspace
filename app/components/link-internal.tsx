import Link from "next/link"

interface InternalLinkProps {
    href: string,
    content: string,
}

export default function InternalLink( {href, content } : InternalLinkProps) {
    return (
        <Link 
            href={href}
            
            className="underline underline-offset-4 mb-2"
        >
            {content}
        </Link>
    )
}