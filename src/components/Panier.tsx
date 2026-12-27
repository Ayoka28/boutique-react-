import { formatPrix } from "../outils";
import { totalPanier } from "../panier";
import type { LignePanier } from "../type";

type PanierProps = {
    lignes: LignePanier[];
    onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
    const total = totalPanier(lignes);

    return (
        <aside className="panier">
            <h2>Mon Panier</h2>

            {lignes.length === 0 && <p>Votre panier est vide.</p>}

            <ul>
                {lignes.map((ligne) => {
                    const sousTotal = ligne.produit.prix * ligne.quantite;

                    return (
                        <li key={ligne.produit.id}>
                            {ligne.quantite} * {ligne.produit.nom} : {formatPrix(sousTotal)}
                            <button
                                type="button"
                                onClick={() => onRetirer(ligne.produit.id)}
                            >
                              Retirer    
                            </button>
                        </li>
                    );                
                })}
            </ul>

            <p className="total">
                Total : <strong>{formatPrix (total)}</strong>
            </p>
        </aside>
    );
}
