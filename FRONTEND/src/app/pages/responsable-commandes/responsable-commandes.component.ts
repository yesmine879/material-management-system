import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommandesService, Commande, Statut } from 'src/app/services/commandes.service';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-responsable-commandes',
  templateUrl: './responsable-commandes.component.html',
  styleUrls: ['./responsable-commandes.component.scss']
})
export class ResponsableCommandesComponent implements OnInit, AfterViewInit {
  commandes: Commande[] = [];
  filtered: Commande[] = [];   // ✅ pour filtres
  loading = false;
  errorMsg = '';

  searchDate = '';
  searchStatus = '';

  selectedCommande?: Commande;

  @ViewChild('detailModal', { static: true }) detailModalRef!: ElementRef;
  private detailModal!: Modal;

  constructor(private commandesService: CommandesService) {}

  ngOnInit(): void {
    this.loadCommandes();
  }

  ngAfterViewInit(): void {
    this.detailModal = new Modal(this.detailModalRef.nativeElement, { backdrop: 'static' });
  }

  /** جلب كلّ الـ commandes */
  loadCommandes(): void {
    this.loading = true;
    this.errorMsg = '';
    this.commandesService.getAll().subscribe({
      next: (res) => {
        this.commandes = res ?? [];
        this.filtered = this.commandes; // ✅ init filtrée
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Erreur lors du chargement des commandes';
      }
    });
  }

  /** ✅ appliquer filtres */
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

  /** فتح المودال مع التفاصيل */
  openDetailModal(c: Commande): void {
    this.selectedCommande = c;
    this.detailModal.show();
  }

  /** غلق المودال */
  closeDetailModal(): void {
    this.detailModal.hide();
  }

  /** تغيير الستاتيو */
  updateStatut(c: Commande, newStatut: Statut): void {
    if (!c.id) return;
    const payload: Partial<Commande> = { statut: newStatut };

    this.commandesService.update(c.id, payload).subscribe({
      next: () => this.loadCommandes(),
      error: () => alert('Erreur lors de la mise à jour du statut')
    });
  }

  /** Clôturer */
  cloturerCommande(c: Commande): void {
    if (!c.id) return;
    this.commandesService.cloturer(c.id).subscribe({
      next: () => this.loadCommandes(),
      error: () => alert("Erreur lors de la clôture de la commande")
    });
  }
  /** Valider commande */
  validerCommande(c: Commande): void {
    if (!c.id) return;

    this.commandesService.valider(c.id).subscribe({
      next: () => this.loadCommandes(),
      error: () => alert("Erreur lors de la validation de la commande")
    });
  }


  /** CSS badge */
  badgeClass(statut?: Statut): string {
    switch (statut) {
      case 'pending':   return 'badge bg-warning text-dark';
      case 'prepared':  return 'badge bg-info text-dark';
      case 'delivered': return 'badge bg-success';
      case 'cancelled': return 'badge bg-danger';
      default:          return 'badge bg-secondary';
    }
  }

  /** trackBy */
  trackById(_i: number, c: Commande): number | undefined {
    return c.id;
  }
}
