import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Article } from '../models/article.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private base = `${environment.apiBaseUrl}/articles`;

  constructor(private http: HttpClient) {}

  // ✅ جلب كل المقالات
  getAll(): Observable<Article[]> {
    return this.http.get<Article[]>(this.base);
  }

  // ✅ جلب مقال بالـ id
  get(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.base}/${id}`);
  }

  // ✅ إنشاء مقال جديد
  create(payload: Omit<Article, 'id'>): Observable<Article> {
    return this.http.post<Article>(this.base, payload);
  }

  // ✅ تحديث مقال
  update(id: number, payload: Article): Observable<Article> {
    return this.http.put<Article>(`${this.base}/${id}`, payload);
  }

  // ✅ حذف مقال
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
