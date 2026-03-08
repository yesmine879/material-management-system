import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api/login'; // adapte le port si nécessaire

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
  // auth.service.ts
  logout(): void {
    localStorage.removeItem('token'); // ou tout autre élément de session
    localStorage.removeItem('user');
    
  }

}
