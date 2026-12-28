// function StudentCard(props){

//     return (
//         <div>
//             <h2>{props.nom}</h2>
//             <p>Filiere : {props.filiere}</p>
//             <p>Age : {props.age}</p>
//             <p>
//                 status : {props.inscrit ? "inscrit" : "Non inscript"}
//             </p>
//         </div>
//     )
// }

// export default StudentCard


// // avec destructuration
// function StudentCard({nom, filiere, niveau}){
//     return (
//         <div>
//             <h2>{nom}</h2>
//             <p>{filiere}</p>
//             <p>{niveau}</p>
//         </div>
//     )
// }

// export default StudentCard

// function StudentCard({
//     nom = "Nom inconnu",
//     filiere = "Filiere non definie"
// }) {
//     return (
//         <div>
//             <h2>{nom}</h2>
//             <p>Filiere : {filiere}</p>
//         </div>
//     )
// }

// export default StudentCard

function StudentCard({etudiant}) {

    return (
        <div>
            <h2>{etudiant.nom}</h2>
            <p>Age : {etudiant.age}</p>
            <p>Filiere : {etudiant.filiere}</p>
            <p>Niveau : {etudiant.niveau}</p>
        </div>
    )
}

export default StudentCard