import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Categorie, CategoriesService } from 'src/app/services/categories.service';

declare var bootstrap: any; // Bootstrap Modal

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  categories: Categorie[] = [];
  filtered: Categorie[] = [];
  loading = false;

  form!: FormGroup;
  isEdit = false;
  selectedId: number | null = null;

  search = '';

  // 🆕 state articles par catégorie
  articlesOfCat: any[] = [];
  showArticles = false;
  selectedCatName = '';

  constructor(private catSrv: CategoriesService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(120)]],
      description: ['']
    });
    this.fetch();
  }

  private get modalEl(): HTMLElement | null {
    return document.getElementById('catModal');
  }

  private openModal(): void {
    const el = this.modalEl;
    if (!el) return;
    const m = bootstrap.Modal.getOrCreateInstance(el);
    m.show();
  }

  private closeModal(): void {
    const el = this.modalEl;
    if (!el) return;
    bootstrap.Modal.getInstance(el)?.hide();
  }

  fetch(): void {
    this.loading = true;
    this.catSrv.getAll().subscribe({
      next: (res) => {
        this.categories = res ?? [];
        this.applyFilter();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    const q = this.search.trim().toLowerCase();
    this.filtered = !q
      ? [...this.categories]
      : this.categories.filter(c =>
          (c.nom ?? '').toLowerCase().includes(q) ||
          (c.description ?? '').toLowerCase().includes(q)
        );
  }

  openAdd(): void {
    this.isEdit = false;
    this.selectedId = null;
    this.form.reset();
    this.openModal();
  }

  openEdit(item: Categorie): void {
    this.isEdit = true;
    this.selectedId = item.id!;
    this.form.patchValue({ nom: item.nom, description: item.description ?? '' });
    this.openModal();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // إظهار الرسائل
      return;
    }
    const payload = this.form.value as Categorie;

    if (this.isEdit && this.selectedId) {
      this.catSrv.update(this.selectedId, payload).subscribe((updated) => {
        const i = this.categories.findIndex(c => c.id === this.selectedId);
        if (i >= 0) {
          this.categories[i] = updated ?? { id: this.selectedId, ...payload };
        }
        this.applyFilter();
        this.closeModal();
      });
    } else {
      this.catSrv.create(payload).subscribe((created) => {
        this.categories.unshift(created);
        this.applyFilter();
        this.closeModal();
      });
    }
  }

  confirmDelete(item: Categorie): void {
    if (!item.id) return;
    const ok = confirm(`Supprimer la catégorie "${item.nom}" ?`);
    if (!ok) return;

    this.catSrv.delete(item.id).subscribe(() => {
      this.categories = this.categories.filter(c => c.id !== item.id);
      this.applyFilter();
    });
  }

  // 🆕 Voir articles d'une catégorie
  viewArticles(cat: Categorie): void {
    if (!cat.id) return;
    this.catSrv.getArticlesByCategorie(cat.id).subscribe({
      next: (res) => {
        this.articlesOfCat = res ?? [];
        this.selectedCatName = cat.nom ?? '';
        this.showArticles = true;
      }
    });
  }

  // 🆕 Retour à la liste des catégories
  backToCategories(): void {
    this.showArticles = false;
    this.articlesOfCat = [];
  }
}
