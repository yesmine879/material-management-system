import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface Categorie {
  id?: number;
  nom: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
}

@Injectable({ providedIn: 'root' })
export class CategoriesService {
  private base = `${environment.apiBaseUrl}/categories`; // ex: http://localhost:8000/api/categories

  constructor(private http: HttpClient) {}

  // ✅ جلب جميع الكاتيجوريز
  getAll(params?: { q?: string }): Observable<Categorie[]> {
    let httpParams = new HttpParams().set('per_page', 0);
    if (params?.q) httpParams = httpParams.set('q', params.q);

    return this.http.get<Categorie[]>(this.base, { params: httpParams })
      .pipe(catchError(this.handle));
  }

  // ✅ جلب كاتيجوري بالـ ID
  getById(id: number): Observable<Categorie> {
    return this.http.get<Categorie>(`${this.base}/${id}`)
      .pipe(catchError(this.handle));
  }

  // ✅ إنشاء كاتيجوري جديدة
  create(data: Categorie): Observable<Categorie> {
    return this.http.post<Categorie>(this.base, data)
      .pipe(catchError(this.handle));
  }

  // ✅ تحديث كاتيجوري
  update(id: number, data: Partial<Categorie>): Observable<Categorie> {
    return this.http.put<Categorie>(`${this.base}/${id}`, data)
      .pipe(catchError(this.handle));
  }

  // ✅ حذف كاتيجوري
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`)
      .pipe(catchError(this.handle));
  }

  // 🆕 ✅ جلب كل Articles متاع كاتيجوري معينة
  getArticlesByCategorie(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/${id}/articles`)
      .pipe(catchError(this.handle));
  }

  private handle(err: any) {
    console.error('[CategoriesService]', err);
    return throwError(() => err);
  }
}
