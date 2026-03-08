import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { CommandesService, Commande, LigneCommande } from '../../services/commandes.service';
import { ArticleService } from '../../services/article.service';
import { Modal } from 'bootstrap';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-commandes',
  templateUrl: './commandes.component.html',
  styleUrls: ['./commandes.component.scss']
})
export class CommandesComponent implements OnInit, AfterViewInit {
  commandes: Commande[] = [];
  filtered: Commande[] = [];   // ✅ نسخة بعد الفلترة

  searchDate = '';             // ✅ filtre par date
  searchStatus = '';           // ✅ filtre par statut

  loading = false;

  @ViewChild('createModal', { static: true }) modalRef!: ElementRef;
  private modal!: Modal;

  @ViewChild('detailModal', { static: true }) detailModalRef!: ElementRef;
  private detailModal!: Modal;

  form!: FormGroup;
  articles: Article[] = [];
  saving = false;
  errorMsg = '';

  selectedCommande?: Commande;

  constructor(
    private commandesService: CommandesService,
    private articleService: ArticleService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadCommandes();
    this.loadArticles();
  }

  ngAfterViewInit(): void {
    this.modal = new Modal(this.modalRef.nativeElement, { backdrop: 'static' });
    this.detailModal = new Modal(this.detailModalRef.nativeElement, { backdrop: 'static' });
  }

  // ===== Commandes =====
  loadCommandes(): void {
    this.loading = true;
    this.commandesService.getAll().subscribe({
      next: (res) => {
        this.commandes = res;
        this.filtered = res;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  // ===== Filtrage =====
  applyFilters(): void {
    this.filtered = this.commandes.filter(c => {
      const matchDate = this.searchDate ? c.date_commande === this.searchDate : true;
      const matchStatus = this.searchStatus ? c.statut === this.searchStatus : true;
      return matchDate && matchStatus;
    });
  }

  resetFilters(): void {
    this.searchDate = '';
    this.searchStatus = '';
    this.filtered = this.commandes;
  }

  // ===== Articles =====
  loadArticles(): void {
    this.articleService.getAll().subscribe({
      next: (res: Article[]) => {
        this.articles = res ?? [];
      },
      error: (err) => console.error('Erreur lors du chargement des articles', err)
    });
  }

  // ===== Form =====
  buildForm(): void {
    const today = new Date().toISOString().slice(0, 10);
    this.form = this.fb.group({
      date_commande: [today, Validators.required],
      lignes: this.fb.array([])
    });
  }

  get lignes(): FormArray {
    return this.form.get('lignes') as FormArray;
  }

  private newLigne(): FormGroup {
    return this.fb.group({
      article_id: [null as number | null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]],
      prix_unitaire: [0, [Validators.required, Validators.min(0)]]
    });
  }

  addLigne(): void { this.lignes.push(this.newLigne()); }
  removeLigne(i: number): void { this.lignes.removeAt(i); }

  onArticleChange(i: number): void {
    const group = this.lignes.at(i) as FormGroup;
    const raw = group.get('article_id')!.value;
    const articleId = Number(raw);
    const art = this.articles.find(a => a.id === articleId);
    group.get('prix_unitaire')!.setValue(art?.prix ?? 0);
  }

  sousTotal(i: number): number {
    const l = this.lignes.at(i).value as LigneCommande;
    return Number(l.quantite || 0) * Number(l.prix_unitaire || 0);
  }

  grandTotal(): number {
    return this.lignes.controls.reduce((sum, _, idx) => sum + this.sousTotal(idx), 0);
  }

  // ===== Modals =====
  openCreateModal(): void {
    this.errorMsg = '';
    this.buildForm();
    this.addLigne();
    if (!this.articles.length) this.loadArticles();
    this.modal.show();
  }
  closeModal(): void { this.modal.hide(); }

  openDetailModal(commande: Commande): void {
    this.selectedCommande = commande;
    this.detailModal.show();
  }
  closeDetailModal(): void { this.detailModal.hide(); }

  // ===== Actions =====
  saveCommande(): void {
    if (this.form.invalid || this.lignes.length === 0) {
      this.errorMsg = 'أدخل كل البيانات و أضف على الأقل سطر واحد.';
      return;
    }

    const lignesPayload = this.lignes.controls.map(ctrl => {
      const v = ctrl.value as any;
      return {
        article_id: Number(v.article_id),
        quantite: Number(v.quantite),
        prix_unitaire: Number(v.prix_unitaire)
      };
    });

    const payload: Partial<Commande> = {
      date_commande: this.form.value.date_commande,
      user_id: 1, // مؤقتًا
      lignes: lignesPayload
    };

    this.saving = true;
    this.commandesService.create(payload).subscribe({
      next: () => { this.saving = false; this.closeModal(); this.loadCommandes(); },
      error: (err) => { this.saving = false; this.errorMsg = err?.error?.message || 'Erreur lors de l\'enregistrement'; }
    });
  }

  deleteCommande(id: number): void {
    if (!confirm('Supprimer cette commande ?')) return;
    this.commandesService.delete(id).subscribe(() => this.loadCommandes());
  }

  badgeClass(statut: string | undefined): string {
    switch (statut) {
      case 'pending':   return 'badge bg-warning text-dark';
      case 'prepared':  return 'badge bg-info text-dark';
      case 'delivered': return 'badge bg-success';
      case 'cancelled': return 'badge bg-danger';
      default:          return 'badge bg-secondary';
    }
  }

  trackById(_i: number, c: Commande) { return c.id; }
}
