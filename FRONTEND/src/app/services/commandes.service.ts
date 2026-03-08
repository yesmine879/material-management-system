import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

/* =======================
   Types / Interfaces
======================= */
export type Statut = 'pending' | 'prepared' | 'delivered' | 'cancelled';

export interface ArticleLite {
  id: number;
  nom: string;
  description?: string;
  prix?: number;
  quantite_stock?: number;
  [key: string]: any;
}

export interface LigneCommande {
  id?: number;
  article_id: number;
  quantite: number;
  prix_unitaire: number;
  total?: number;
  article?: ArticleLite; // revient du backend avec relation
}

export interface Commande {
  id?: number;
  date_commande: string;
  statut?: Statut;
  user_id?: number;
  total?: number;
  lignes?: LigneCommande[];
}

/* =======================
   Service
======================= */
@Injectable({ providedIn: 'root' })
export class CommandesService {
  private readonly api = `${environment.apiBaseUrl}/commandes`; 
  // مثال: http://localhost:8000/api/commandes

  constructor(private http: HttpClient) {}

  /** Get all commandes */
  getAll(): Observable<Commande[]> {
    return this.http.get<Commande[]>(this.api);
  }

  /** Get one commande */
  getById(id: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.api}/${id}`);
  }

  /** Create new commande */
  create(commande: Partial<Commande>): Observable<Commande> {
    return this.http.post<Commande>(this.api, commande);
  }

  /** Update (PUT complet) */
  update(id: number, payload: Partial<Commande>): Observable<Commande> {
    return this.http.put<Commande>(`${this.api}/${id}`, payload);
  }

  /** Delete commande */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  /* ==============================
     Actions spécifiques (statut)
  ============================== */

  /** ✅ Valider => pending → prepared */
  valider(id: number): Observable<Commande> {
    return this.http.patch<Commande>(`${this.api}/${id}/valider`, {});
  }

  /** 🔵 Clôturer => prepared → delivered (décrémente stock) */
  cloturer(id: number): Observable<Commande> {
    return this.http.patch<Commande>(`${this.api}/${id}/cloturer`, {});
  }

  /** ❌ Annuler => pending/prepared → cancelled */
  annuler(id: number): Observable<Commande> {
    return this.http.patch<Commande>(`${this.api}/${id}/annuler`, {});
  }

  /** (Optionnel) Update statut direct (fallback) */
  setStatut(id: number, statut: Statut): Observable<Commande> {
    return this.http.put<Commande>(`${this.api}/${id}`, { statut });
  }
}
