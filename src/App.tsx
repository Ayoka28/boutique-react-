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

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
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