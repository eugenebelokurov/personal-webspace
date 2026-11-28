import BananaLeaf from "../files/banana-leaf.webp"

import SectionHeader from "./section-header"
import NoteCard from "./note-card"

// import EverythingIsTB from "/notes-thoughts/everything-is-tuberculosis.png"

export default function NotesThoughts() {
    
    const href = "notes/everything-is-tuberculosis"
    const title = "Thoughts after reading ‘Everything is tuberculosis’ by John Green"
    const dateCreated = "23 Nov 2026"
    const cover = "/notes-thoughts/everything-is-tuberculosis.webp"

    return (
        <div className="md:col-span-3 md:pr-2">
          <SectionHeader title="notes and thoughts" alt="Notes image" img={BananaLeaf}/>
          <div
            className="my-4"
          >
            <NoteCard href={href} title={title} dateCreated={dateCreated} cover={cover}/>
          </div>
        </div>
    )
}