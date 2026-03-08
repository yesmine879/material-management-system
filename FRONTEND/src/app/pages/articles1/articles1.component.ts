import { Component, OnInit } from '@angular/core';
import { Articles1Service, Article } from '../../services/articles1.service';

@Component({
  selector: 'app-articles1',
  templateUrl: './articles1.component.html',
  styleUrls: ['./articles1.component.scss']
})
export class Articles1Component implements OnInit {
  articles: Article[] = [];
  filtered: Article[] = [];   // ✅ نسخة filtrée
  loading = false;
  searchTerm = '';            // ✅ champ recherche

  constructor(private articlesService: Articles1Service) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading = true;
    this.articlesService.getAllForResponsable().subscribe({
      next: (data) => {
        this.articles = data;
        this.filtered = data; // init filtrée
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur de chargement articles', err);
        this.loading = false;
      }
    });
  }

  getCategorie(article: Article): string {
    return article.categorie?.nom || '-';
  }

  getFournisseur(article: Article): string {
    return article.fournisseur?.nom || '-';
  }

  // ✅ Filtrer حسب mot clé
  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = this.articles.filter(a =>
      a.nom.toLowerCase().includes(term) ||
      (a.description?.toLowerCase().includes(term) ?? false) ||
      (this.getCategorie(a).toLowerCase().includes(term)) ||
      (this.getFournisseur(a).toLowerCase().includes(term))
    );
  }

  // ✅ Compteur
  get count(): number {
    return this.filtered.length;
  }
}
