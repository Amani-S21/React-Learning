// // function App() {
// //   return (
// //     <div>
// //       <h1>Bienvenue dans React JS</h1>

// //       <p>
// //         Aujourd'hui, je commence mon apprentissage
// //         de React
// //       </p>

// //       <button>Commencer</button>
// //     </div>
// //   )
// // }

// // export default App

// function App(){

//   const nom = "Deogratias"
//   const filiere = "Informatique"
//   const niveau = "Licence 1"

//   const prix = 200
//   const quantite = 5

//   const age = 15

//   const connecte = true

//   const note = 7
//   function verifierResultat() {
//       if (note >= 10){
//         return "Admis"
//       } else {
//         return "Echec"
//       }
      
//     }

//   return (
   
//     <div>

//        <div>
//       <h1>Mon profil Etudiant</h1>

//       <p>Nom : {nom}</p>

//       <p>Filiere : {filiere}</p>

//       <p>Niveau : {niveau}</p>
//     </div>

//     <div>
//       <h1>FACTURE</h1>

//       <p>Prix unitaire : {prix}</p>
//       <p>Quantite : {quantite}</p>
//       <p>Total : {prix * quantite}</p>
//     </div>

//     <div>
//       <h1>VERIFICATION DE L"AGE</h1>

//       <p>
//         {age >= 18 ? "Vous etes majeur" : "Vous etes mineur"}
//       </p>
//     </div>

//     <div>
//       <h1>MON APPLICATION</h1>
//       {connecte && <p>Bienvenue dans votre espace</p>}
//     </div>

    
//     <div>
//       <h1>Resultat academique</h1>
//       <p>Note : {note}</p>
//       <p>Resulat : {verifierResultat()}</p>
//     </div>

//     </div>

//   )
// }

// export default App



// // function App(){
// //   return(
// //     <>
// //     <H1>bIENVENUE</H1>
// //     <P>APPRENDRE</P>
// //     </>
// //   )
// // }

// // function Bonjour(){
// //   return (){
// //     <h1>Bonjour, bienveu</h1>
// //   }
// // }




// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Main from "./components/Main";
// import Footer from "./components/Footer";

// // import { Header, Footer } from "./components/Header";

// function App(){
//   return(
//     <div>
//       <Header/>
//       <Navbar/>
//       <Main/>
//       <Footer/>
//     </div>
//   )
// }

// export default App


// import StudentCard from "./StudentCard";

// function App(){

//   return (
//     // <div>
//     //   <h1>LISTE DES ETUDIANTS</h1>

//     //   <StudentCard
//     //   nom = "Deogracis Bahati"
//     //   filiere= "Informatique"
//     //   age={24}
//     //   inscrit={false}
//     //   />
//     // </div>


//     <div>
//       <StudentCard
//       nom= "Julien"
//       />
//       <StudentCard/>
//     </div>
//   )
// }

// export default App


import StudentCard from "./StudentCard";
import Competences from "./competences";
import Boutton from "./Button";
import { useState } from "react";

function App() {

  const etudiant = {
    nom : "Julien bahati",
    age: 32,
    filiere: "Informatique",
    niveau: "Licence"
  }

  const competences = [
    "HTML",
    "CSS",
    "JavaScript",
    "REACT",
    "FASTAPI",
    "PHP"
  ]

  function direBonjour(){
    alert("Bonjour, Bienvenue dans React Learning")
  }

  function saluer(){
    console.log("la souri et ur e bouton")
  }

  const [compteur, setCompteur] = useState(0)
  // function incrementer(){
  //   setCompteur(compteur + 1)
  // } 

  // const [nom, setNom] = useState("Deo")

  const [visible, setVisible] = useState(false)

  const [noms, setNoms] = useState([
    "Deogratias",
    "Julien",
    "Marie"
  ])

  // const [nom, setNom] = useState("")
  // const [email, setEmail] = useState("")
  // const [telephone, setTelephone] = useState("")
  // const [promotion, setPromotion] = useState("")

  const [eleve, setEleve] = useState({
    nom: "",
    email: "",
    telephone: "",
    promotion: ""
  })

  function modifierChamp(e){
    const {name, value} = e.target

    setEleve({
      ...eleve,
      [name]: value
    })
  }



  return (
    <div>
      <StudentCard etudiant={etudiant}/>
      
      <div>
        <h1>Mes competences</h1>
        <Competences liste={competences} />
      </div>

      <div>
        <h2>Communication entre composant</h2>
        <Boutton action={direBonjour}/>
      </div>

      <button onMouseOver={saluer}>Passez la souris</button>

      <div>
        <h1>MON COMPTEUR</h1>
        <h2>{compteur}</h2>
        <button onClick={() => setCompteur(prev => prev + 1)}>Ajouter</button>
        <button onClick={() => setCompteur(compteur - 1)}>Soustraire</button>
        <button onClick={() => setCompteur(0)}>Reinitialiser</button>
      </div>

      {/* <div>
        <h1>Nom : {nom}</h1>
        <button onClick={() => setNom("Julien")}>Modiier name</button>
      </div> */}

      <div>
        <h1>GESTION DE VISIBIITE</h1>
        <button onClick={() => setVisible(prev => !prev)}>Afficher/ Masquer</button>
        {visible && <p>Bienvenue dans notre application</p>}
      </div>

      <div>
        <h1>LISTE DES ETUDIANTS</h1>
        {noms.map((nom, index) => (
          <p key={index}>{nom}</p>
        ))}
        <button onClick={() => setNoms(prev => [...prev, "Clarice"])}>Ajouter etudiant</button>
      </div>

      {/* <div>
        <h1>Inscription des etudiants</h1>
        <form action="">
          <label htmlFor="">Nom complet</label>
          <input type="text" />
          <label htmlFor="">Email</label>
          <input type="mail" />
          <label htmlFor="">Mot de poasse</label>
          <input type="password" />
          <button type="submit">S'inscrire</button>
        </form>
      </div> */}

      {/* <div>
        <h1>INSCRIPTION DES ETUDIANT</h1>

        <input 
        type="text" 
        placeholder="Nom complet"
        value={nom} 
        onChange={(e) => setNom(e.target.value)} 
        />

        <input 
        type="email" 
        placeholder="adresse mail"
        value={email}
        onchange={(e) => setEmail(e.target.value)}
        />

        <input 
        type="tel" 
        placeholder="telephone"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
        />

        <input 
        type="text" 
        placeholder="promotion"
        value={promotion}
        onChange={(e) => setPromotion(e.target.value)}
        />

        <h2>Infromations saisies</h2>
        
        <p>Nom : {nom}</p>
        <p>Email : {email}</p>
        <p>Telephone : {telephone}</p>
        <p>Promotion : {promotion}</p>
      </div> */}



      <div>
        <h1>INSCRIPTION DES ETUDIANT</h1>

        <input 
        type="text" 
        placeholder="Nom complet"
        value={eleve.nom} 
        onChange={modifierChamp} 
        />

        <input 
        type="email" 
        placeholder="adresse mail"
        value={eleve.email}
        onchange={modifierChamp}
        />

        <input 
        type="tel" 
        placeholder="telephone"
        value={eleve.telephone}
        onChange={modifierChamp}
        />

        <input 
        type="text" 
        placeholder="promotion"
        value={eleve.promotion}
        onChange={modifierChamp}
        />

        <h2>Infromations saisies</h2>
        
        <p>Nom : {eleve.nom}</p>
        <p>Email : {eleve.email}</p>
        <p>Telephone : {eleve.telephone}</p>
        <p>Promotion : {eleve.promotion}</p>
      </div>

    </div>
  )
}

export default App