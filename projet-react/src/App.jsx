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




import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App(){
  return(
    <div>
      <Header/>
      <Navbar/>
      <Main/>
      <Footer/>
    </div>
  )
}

export default App