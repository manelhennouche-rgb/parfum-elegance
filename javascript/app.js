const produits = [
   {
      id: 1,
      nom: "Coco Mademoiselle",
      description: "Élégance moderne et fraîcheur intemporelle.",
      image: "img2.png",
      categorie: "femme", prix: "26 000 DA"
   },
   {
      id: 12,
      nom: "Bleu de Chanel",
      description: "Raffinement moderne et liberté intense.",
      image: "img13.png", categorie: "homme",
      prix: "24 000 DA"
   },

   {
      id: 2,
      nom: "J'adore",
      description: "Une fragrance florale luxueuse et féminine.",
      image: "img3.png",
      categorie: "femme",
      prix: "22 000DA"
   },
   {
      id: 26,
      nom: "Fleur de Peau",
      description: "Douceur musquée et élégance subtile.",
      image: "img27.png", categorie: "mixte",
      prix: "40 000 DA"
   },
   {
      id: 3,
      nom: "Libre",
      description: "Un parfum doux, joyeux et raffiné.",
      image: "img4.png", categorie: "femme",
      prix: "20 000 DA"
   },
   {
      id: 24,
      nom: "Wood Sage & Sea Salt",
      description: "Fraîcheur naturelle inspirée de la mer.",
      image: "img25.png", categorie: "mixte",
      prix: "28 000 DA"
   },

   {
      id: 4,
      nom: "La Vie Est Belle",
      description: "Un parfum doux, joyeux et raffiné.",
      image: "img5.png", categorie: "femme",
      prix: "18 000 DA"
   },

   {
      id: 6,
      nom: "Paradoxe",
      description: "Modernité sophistiquée et affirmé",
      image: "img7.png", categorie: "femme",
      prix: "22 000 DA"
   },
   {
      id: 8,
      nom: "Donna Born In Roma",
      description: "Glamour contemporain inspiré de Rome.",
      image: "img9.png", categorie: "femme",
      prix: "22 000 DA"
   },
   {
      id: 9,
      nom: "Good Girl",
      description: "Séduction mystérieuse et puissance féminine.",
      image: "img10.png", categorie: "femme",
      prix: "19 000 DA"
   },
   {
      id: 10,
      nom: "L'Interdit",
      description: "Audace florale avec une touche envoûtante.",
      image: "img11.png", categorie: "femme",
      prix: "20 000 DA"
   },

   {
      id: 11,
      nom: "Sauvage",
      description: "Fraîcheur brute et masculinité puissante.",
      image: "img12.png", categorie: "homme",
      prix: "22 000 DA"
   },


   {
      id: 13,
      nom: "Acqua di Giò",
      description: "Fraîcheur aquatique iconique.",
      image: "img14.png", categorie: "homme",
      prix: "18 000 DA"
   },
   {
      id: 14,
      nom: "1 Million",
      description: "Luxe audacieux et charisme affirmé.",
      image: "img15.png", categorie: "homme",
      prix: "17 000 DA"
   },
   {
      id: 15,
      nom: "Creed",
      description: "Puissance, luxe et prestige intemporel.",
      image: "img21.png", categorie: "homme",
      prix: "18 000 DA"
   },

   {
      id: 16,
      nom: "Eros",
      description: "Passion intense et énergie séduisante.",
      image: "img16.png", categorie: "homme",
      prix: "18 000 DA"
   },
   {
      id: 17,
      nom: "Terre d'Hermès",
      description: "Élégance boisée et naturelle.",
      image: "img20.png", categorie: "homme",
      prix: "23 000 DA"
   },
   {
      id: 18,
      nom: "Boss Bottled",
      description: "Confiance et sophistication quotidienne.",
      image: "img17.png", categorie: "homme",
      prix: "16 000 DA"
   },
   {
      id: 7,
      nom: "Si",
      description: "Élégance italienne douce et affirmée.",
      image: "img8.png", categorie: "femme",
      prix: "20 000 DA"
   },
   {
      id: 19,
      nom: "Y",
      description: "Esprit moderne et ambition masculine.",
      image: "img19.png", categorie: "homme",
      prix: "22 000 DA"
   },
   {
      id: 20,
      nom: "Oud Wood",
      description: "Luxe oriental rare et captivant.",
      image: "img18.png", categorie: "homme",
      prix: "45 000 DA"
   },
   {
      id: 21,
      nom: "Raccart Rouge 540",
      description: "Luxe raffiné et signature inoubliable.",
      image: "img22.png", categorie: "mixte",
      prix: "55 000 DA"
   },
   {
      id: 22,
      nom: "Santal 33",
      description: "Bois chaleureux et style iconique.",
      image: "img23.png", categorie: "mixte",
      prix: "45 000 DA"
   },
   {
      id: 23,
      nom: "Bal d'Afrique",
      description: "Voyage vibrant et exotique.",
      image: "img24.png", categorie: "mixte",
      prix: "35 000 DA"
   },

   {
      id: 25,
      nom: "Black Orchid",
      description: "Mystère intense et sophistication rare.",
      image: "img26.png", categorie: "mixte",
      prix: "28 000 DA"
   },

   {
      id: 27,
      nom: "Silver Mountain Water",
      description: "Pureté fraîche et énergie alpine.",
      image: "img28.png", categorie: "mixte",
      prix: "50 000 DA"
   },
   {
      id: 28,
      nom: "Molecule 01",
      description: "Minimalisme moderne et allure unique.",
      image: "img29.png", categorie: "mixte",
      prix: "30 000 DA"
   },
   {
      id: 29,
      nom: "Replica Jazz Club",
      description: "Ambiance chaleureuse et notes profondes.",
      image: "img30.png", categorie: "mixte",
      prix: "25 000 DA"
   },
   {
      id: 30,
      nom: "Naxos",
      description: "Richesse orientale et douceur sophistiquée.",
      image: "img31.png", categorie: "mixte",
      prix: "55 000 DA"
   },

];
const imagePath = window.location.pathname.includes("content")
   ? "../images/"
   : "images/";

function afficherProduits(liste) {
   const container = document.getElementById("produits-container");
   if (!container) return;

   container.innerHTML = "";

   liste.forEach(p => {
      container.innerHTML += `
         <div class="card">
            <img src="${imagePath + p.image}" alt="${p.nom}">
            <h3>${p.nom}</h3>
            <p>${p.description}</p>
            <span class="prix">${p.prix}</span>

            <button class="btn-panier" onclick="ajouterAuPanier(${p.id})">
               Ajouter au panier
            </button>
         </div>
      `;
   });
}
function supprimerDuPanier(index) {
   panier.splice(index, 1);

   localStorage.setItem("panier", JSON.stringify(panier));

   afficherPanier();
}

function filtrerProduits(categorie) {
   if (categorie === "all") {
      afficherProduits(produits);

   } else {
      const filtres = produits.filter(p => p.categorie === categorie);
      afficherProduits(filtres);
   }
}


document.addEventListener("DOMContentLoaded", () => {

   if (document.getElementById("produits-container")) {

      if (window.location.pathname.includes("products.html")) {
         afficherProduits(produits); // tous les produits
      } else {
         afficherProduits(produits.slice(0, 3)); // accueil = 3 produits
      }

   }

   if (document.getElementById("panier-container")) {
      afficherPanier();
   }

});

let panier = JSON.parse(localStorage.getItem("panier")) || [];

function ajouterAuPanier(id) {
   const produit = produits.find(p => p.id === id);
   panier.push(produit);

   localStorage.setItem("panier", JSON.stringify(panier));

   alert(`${produit.nom} a été ajouté au panier !`);
}
function afficherPanier() {
   const container = document.getElementById("panier-container");
   const panier = JSON.parse(localStorage.getItem("panier")) || [];

   if (!container) return;

   container.innerHTML = "";

   if (panier.length === 0) {
      container.innerHTML = "<p>Votre panier est vide.</p>";
      return;
   }

   panier.forEach((produit, index) => {
      container.innerHTML += `
         <div class="card">
            <img src="${produit.image}" alt="${produit.nom}">
            <h3>${produit.nom}</h3>
            <p>${produit.prix}</p>

            <button class="btn-supprimer" onclick="supprimerDuPanier(${index})">
               Supprimer
            </button>
         </div>
      `;
   });
}

const userInfo = document.getElementById("userInfo");

const session = JSON.parse(localStorage.getItem("session"));
const loginLink =
document.getElementById("loginLink");
const logoutBtn =
document.getElementById("logoutBtn");

if(session){

   if(userInfo){
      userInfo.textContent =
      `Bonjour ${session.nom}`;
   }

   if(loginLink){
      loginLink.style.display = "none";
   }

   if(logoutBtn){
      logoutBtn.style.display = "inline";
   }

}

if (userInfo && session) {
   userInfo.textContent = `Bonjour ${session.nom}`;
}



if(logoutBtn){

   logoutBtn.addEventListener("click", ()=>{

      localStorage.removeItem("session");

      window.location.href =
      "../content/connexion.html";

   });

}
document
.getElementById("validerCommande")
.addEventListener("click", ()=>{

const nom =
document.getElementById("nomCommande").value;

const telephone =
document.getElementById("telephone").value;

const regexNom =
/^[A-Za-zÀ-ÿ\s]{3,30}$/;

const regexTel =
/^0[567][0-9]{8}$/;

if(!regexNom.test(nom)){
alert("Nom invalide");
return;
}

if(!regexTel.test(telephone)){
alert("Téléphone invalide");
return;
}

alert("Commande confirmée");

});
const countPanier =
document.getElementById("countPanier");

if(countPanier){

countPanier.innerText =
`(${panier.length})`;

}
const hamburger =
document.getElementById("hamburger");

const menu =
document.getElementById("menu");

if(hamburger){

   hamburger.addEventListener("click", ()=>{

      menu.classList.toggle("active");

   });

}

