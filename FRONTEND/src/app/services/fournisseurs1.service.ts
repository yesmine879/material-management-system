import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Fournisseur {
  id: number;
  nom: string;
  adresse?: string;
  telephone?: string;
  email?: string;
}

@Injectable({ providedIn: 'root' })
export class Fournisseurs1Service {
  private readonly api = `${environment.apiBaseUrl}/responsable/fournisseurs`;

  constructor(private http: HttpClient) {}

  getAllForResponsable(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(this.api);
  }
}
