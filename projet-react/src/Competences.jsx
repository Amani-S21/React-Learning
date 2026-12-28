function Competences({liste}) {

    return (
        <ul>
            {liste.map((competence, index) => (
                <li key={index}>{competence}</li>
            ))}
        </ul>
    )
}

export default Competences