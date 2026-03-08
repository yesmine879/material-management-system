import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Article } from '../../models/article.model';
import { Categorie } from '../../models/categorie.model';
import { Fournisseur } from '../../models/fournisseur.model';
import { ArticleService } from '../../services/article.service';
import { CategoriesService } from '../../services/categories.service';
import { FournisseurService } from '../../services/fournisseur.service';
import { Modal } from 'bootstrap';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-articles',
  templateUrl: './articles.component.html',
  styleUrls: ['./articles.component.scss']
})
export class ArticlesComponent implements OnInit, AfterViewInit {
  articles: Article[] = [];
  filtered: Article[] = [];
  categories: Categorie[] = [];
  fournisseurs: Fournisseur[] = [];

  search = '';
  loading = false;
  saving = false;
  isEdit = false;

  form!: FormGroup;

  @ViewChild('aModal', { static: true }) modalRef!: ElementRef;
  private modal?: Modal;

  constructor(
    private articleService: ArticleService,
    private categorieService: CategoriesService,
    private fournisseurService: FournisseurService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [null],
      nom: ['', Validators.required],
      description: [''],
      quantite_stock: [0, [Validators.required, Validators.min(1)]],
      prix: [0, [Validators.required, Validators.min(1)]],
      categorie_id: [null, Validators.required],
      fournisseur_id: [null, Validators.required],
    });
    this.loadData();
  }

  ngAfterViewInit(): void {
    if (this.modalRef) {
      this.modal = new Modal(this.modalRef.nativeElement, { backdrop: 'static' });
    }
  }

  loadData(): void {
    this.loading = true;
    this.articleService.getAll().pipe(
      finalize(() => (this.loading = false))
    ).subscribe(res => {
      this.articles = Array.isArray(res) ? res : (res as any).data || [];
      this.filtered = [...this.articles];
    });
    this.categorieService.getAll().subscribe(res => (this.categories = res || []));
    this.fournisseurService.getAll().subscribe(res => (this.fournisseurs = res || []));
  }

  applyFilter(): void {
    const s = (this.search || '').toLowerCase();
    this.filtered = this.articles.filter(a =>
      (a.nom || '').toLowerCase().includes(s) ||
      (a.description?.toLowerCase().includes(s) ?? false)
    );
  }

  openCreate(): void {
    this.isEdit = false;
    this.form.reset({
      id: null,
      nom: '',
      description: '',
      quantite_stock: 0,
      prix: 0,
      categorie_id: null,
      fournisseur_id: null,
    });
    this.modal?.show();
  }

  openEdit(article: Article): void {
    this.isEdit = true;
    this.form.patchValue(article);
    this.modal?.show();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;

    const payload = this.form.value;

    const req$ = (this.isEdit && payload.id)
      ? this.articleService.update(payload.id, payload)
      : this.articleService.create(payload);

    req$.pipe(finalize(() => (this.saving = false))).subscribe({
      next: () => {
        this.modal?.hide();
        this.loadData();
      },
      error: (err) => console.error('Erreur save article:', err)
    });
  }

  remove(id?: number): void {
    if (!id) return;
    if (!confirm('Voulez-vous vraiment supprimer cet article ?')) return;
    this.articleService.delete(id).subscribe(() => this.loadData());
  }

  catName(id: number): string {
    return this.categories.find(c => c.id === id)?.nom || '';
  }

  fourName(id: number): string {
    return this.fournisseurs.find(f => f.id === id)?.nom || '';
  }
}
