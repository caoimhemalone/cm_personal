type TechnologyTagsProps = {
    technologies: string[]
    limit?: number
}

function TechnologyTags({ technologies, limit = 20 }: TechnologyTagsProps) {
    const limitedTechnologies = technologies.slice(0, limit || technologies.length)
    return (
        <ul className="mt-3 flex flex-wrap gap-2 px-5">
            {limitedTechnologies.map((item) => (
                <li key={item} className="rounded-full border border-coral-orange bg-transparent px-3 py-1 text-[10px] text-coral-orange list-none">
                    {item}
                </li>
            ))}
        </ul>
    )
}

export default TechnologyTags;