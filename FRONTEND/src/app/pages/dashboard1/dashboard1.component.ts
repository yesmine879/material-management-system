import { Component, OnInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { ArticleService } from 'src/app/services/article.service';
import { CommandesService } from 'src/app/services/commandes.service';
import { CategoriesService } from 'src/app/services/categories.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-dashboard1',
  templateUrl: './dashboard1.component.html',
  styleUrls: ['./dashboard1.component.scss']
})
export class Dashboard1Component implements OnInit {
  statCards: any[] = [];
  lowStockArticles: any[] = [];

  constructor(
    private articleService: ArticleService,
    private commandesService: CommandesService,
    private categoriesService: CategoriesService,
    private fournisseursService: FournisseurService
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadLowStock();
    this.loadCharts();
  }

  /** Statistiques */
  loadStats(): void {
    this.statCards = [
      { title: 'Articles', value: 0, icon: 'bi bi-box', color: '#0ea5e9' },
      { title: 'Catégories', value: 0, icon: 'bi bi-folder', color: '#6366f1' },
      { title: 'Fournisseurs', value: 0, icon: 'bi bi-truck', color: '#10b981' },
      { title: 'Commandes préparées', value: 0, icon: 'bi bi-cart-check', color: '#f59e0b' }
    ];

    this.articleService.getAll().subscribe(arts => this.statCards[0].value = arts.length);
    this.categoriesService.getAll().subscribe(cats => this.statCards[1].value = cats.length);
    this.fournisseursService.getAll().subscribe(fourns => this.statCards[2].value = fourns.length);

    this.commandesService.getAll().subscribe(cmds => {
      this.statCards[3].value = cmds.filter(c => c.statut === 'prepared').length;
    });
  }

  /** Articles faibles en stock */
  loadLowStock(): void {
    this.articleService.getAll().subscribe(arts => {
      this.lowStockArticles = arts.filter(a => a.quantite_stock < 5); // seuil 5
    });
  }

  /** Répartition des articles par catégorie */
loadCharts(): void {
  this.categoriesService.getAll().subscribe(cats => {
    this.articleService.getAll().subscribe(arts => {
      const labels = cats.map(c => c.nom);

      // نحسب عدد articles في كل catégorie
      const data = cats.map(c =>
        arts.filter(a => a.categorie?.id === c.id).length
      );

      new Chart("stockChart1", {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Articles par catégorie',
            data,
            backgroundColor: '#0ea5e9'
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1
              }
            }
          }
        }
      });
    });
  });
}


}
