import { useState } from "react";
import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue.tsx";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { Entete } from "./components/Entete.tsx";
import { Panier } from "./components/Panier.tsx";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./type.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((produit) => {
    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const correspondNom = produit.nom.toLowerCase().includes(texte);
    return correspondCategorie && correspondNom;  
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <div className="filtres">
            <input
             type="search"
             value={recherche}
             placeholder="Rechercher un produit"
             onChange={(event) => setRecherche(event.target.value)}
            />
            <select 
              value={categorie}
              onChange={(event) => setCategorie(event.target.value)}
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <aside className="Panier">
        <Panier lignes={panier} onRetirer={retirer} />
          <h2>Mon panier</h2>
        </aside>
      </main>
      <CarteProduit produit={catalogue[0]}  onAjouter={ajouter} />
    </>
  );
}

export default App;