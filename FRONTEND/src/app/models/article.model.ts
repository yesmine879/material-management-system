import { Categorie } from './categorie.model';
import { Fournisseur } from './fournisseur.model';

export interface Article {
  id?: number;                // اختيارية وقت الإنشاء
  nom: string;
  description?: string;
  quantite_stock: number;
  prix: number;
  categorie_id: number;
  fournisseur_id: number;

  // علاقات (لما نجيب بال backend with)
  categorie?: Categorie;
  fournisseur?: Fournisseur;
}
