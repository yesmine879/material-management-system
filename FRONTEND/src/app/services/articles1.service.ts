import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Article {
  id: number;
  nom: string;
  description?: string;
  prix?: number;
  quantite_stock?: number;
  categorie?: { id: number; nom: string };
  fournisseur?: { id: number; nom: string };
}

@Injectable({ providedIn: 'root' })
export class Articles1Service {
  private readonly api = `${environment.apiBaseUrl}/responsable/articles`;

  constructor(private http: HttpClient) {}

  getAllForResponsable(): Observable<Article[]> {
    return this.http.get<Article[]>(this.api);
  }
}
