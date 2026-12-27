import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue.tsx";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { Entete } from "./components/Entete.tsx";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}

export default App;