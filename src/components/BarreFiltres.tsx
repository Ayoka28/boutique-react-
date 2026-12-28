type BarreFiltreProps = {
    recherche: string;
    categorie: string;
    onRechercheChange: (valeur: string) => void;
    onCategorieChange: (valeur: string) => void;
};

export function BarreFiltres({
    recherche,
    categorie,
    onRechercheChange,
    onCategorieChange,
}: BarreFiltreProps) {
  return (
    <div className="filtres">
        <input
          type="search"
          value={recherche}
          placeholder="Rechercher un produit"
          onChange={(event) => onRechercheChange(event.target.value)}
        />
        <select
          value={categorie}
          onChange={(event) => onCategorieChange(event.target.value)}
        >
            <option value="toutes">Toutes les catégories</option>
            <option value="vetements">Vêtements</option>
            <option value="chaussures">Chaussures</option>
            <option value="accessoires">Accessoires</option>
            <option value="maison">Maison</option>
        </select>
    </div>
  );  
}
