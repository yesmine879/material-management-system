import { Component, OnInit } from '@angular/core';
import { Fournisseurs1Service, Fournisseur } from '../../services/fournisseurs1.service';

@Component({
  selector: 'app-fournisseurs1',
  templateUrl: './fournisseurs1.component.html',
  styleUrls: ['./fournisseurs1.component.scss']
})
export class Fournisseurs1Component implements OnInit {
  fournisseurs: Fournisseur[] = [];
  filtered: Fournisseur[] = [];   // ✅ نسخة بعد الفلترة
  loading = false;
  searchTerm = '';                // ✅ البحث

  constructor(private fournisseursService: Fournisseurs1Service) {}

  ngOnInit(): void {
    this.loadFournisseurs();
  }

  loadFournisseurs(): void {
    this.loading = true;
    this.fournisseursService.getAllForResponsable().subscribe({
      next: (data) => {
        this.fournisseurs = data;
        this.filtered = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur de chargement fournisseurs', err);
        this.loading = false;
      }
    });
  }

  // ✅ تطبيق البحث
  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = this.fournisseurs.filter(f =>
      f.nom.toLowerCase().includes(term) ||
      (f.adresse?.toLowerCase().includes(term) ?? false) ||
      (f.telephone?.toLowerCase().includes(term) ?? false) ||
      (f.email?.toLowerCase().includes(term) ?? false)
    );
  }

  // ✅ compteur
  get count(): number {
    return this.filtered.length;
  }
}
