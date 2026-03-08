import { Component, OnInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { CommandesService } from 'src/app/services/commandes.service';
import { ArticleService } from 'src/app/services/article.service';
import { CategoriesService } from 'src/app/services/categories.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  /** بيانات الكروت */
  statCards: any[] = [];

  /** آخر طلبات */
  lastCommandes: any[] = [];

  /** آخر مقالات */
  lastArticles: any[] = [];

  constructor(
    private commandesService: CommandesService,
    private articleService: ArticleService,
    private categoriesService: CategoriesService,
    private fournisseursService: FournisseurService
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadCharts();
    this.loadLastCommandes();
    this.loadLastArticles();
  }

  /** تحميل الإحصائيات */
  loadStats(): void {
    this.statCards = [
      { title: 'Catégories', value: 0, icon: 'bi bi-folder-fill', color: '#6366f1' },
      { title: 'Articles', value: 0, icon: 'bi bi-box-seam', color: '#0ea5e9' },
      { title: 'Fournisseurs', value: 0, icon: 'bi bi-truck', color: '#10b981' },
      { title: 'Commandes', value: 0, icon: 'bi bi-cart-check', color: '#f59e0b' },
    ];

    this.categoriesService.getAll().subscribe(cats => {
      this.statCards[0].value = cats.length;
    });

    this.articleService.getAll().subscribe(arts => {
      this.statCards[1].value = arts.length;
    });

    this.fournisseursService.getAll().subscribe(fourns => {
      this.statCards[2].value = fourns.length;
    });

    this.commandesService.getAll().subscribe(cmds => {
      this.statCards[3].value = cmds.length;
    });
  }

  /** Charts */
  /** Charts */
loadCharts(): void {
  this.commandesService.getAll().subscribe(cmds => {
    // نعمل إحصاء حسب statut
    const counts: { [key: string]: number } = {
      pending: 0,
      prepared: 0,
      delivered: 0,
      cancelled: 0
    };

    cmds.forEach(c => {
      if (c.statut && counts.hasOwnProperty(c.statut)) {
        counts[c.statut]++;   // نزيد العدد متاع statut هذا
      }
    });

    // Pie Chart
    new Chart("statusChart", {
      type: 'pie',
      data: {
        labels: ['Pending', 'Prepared', 'Delivered', 'Cancelled'],
        datasets: [{
          data: [
            counts['pending'],
            counts['prepared'],
            counts['delivered'],
            counts['cancelled']
          ],
          backgroundColor: ['#facc15','#3b82f6','#22c55e','#ef4444']
        }]
      }
    });

    // Line Chart (commandes بالشهر) - يلزمنا تاريخ
    const months = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
    const monthlyCounts = new Array(12).fill(0);

    cmds.forEach(c => {
      if (c.date_commande) {
        const month = new Date(c.date_commande).getMonth(); // 0-11
        monthlyCounts[month]++;
      }
    });

    new Chart("monthlyChart", {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Commandes',
          data: monthlyCounts,
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99,102,241,0.2)',
          fill: true,
          tension: .4
        }]
      }
    });
  });
}


  /** آخر 3 commandes */
  /** Dernières commandes */
loadLastCommandes(): void {
  this.commandesService.getAll().subscribe(cmds => {
    // نرتب حسب date_commande من الأجدد للأقدم
    const sorted = cmds.sort((a, b) =>
      new Date(b.date_commande).getTime() - new Date(a.date_commande).getTime()
    );

    // ناخذ آخر 3
    this.lastCommandes = sorted.slice(0, 3);
  });
}


  /** آخر 3 articles */
  /** Derniers articles */
loadLastArticles(): void {
  this.articleService.getAll().subscribe(arts => {
    const sorted = arts.sort((a, b) =>
      (b.id ?? 0) - (a.id ?? 0)   // نفرض إنّو id يزيد كل مرة
    );
    this.lastArticles = sorted.slice(0, 3);
  });
}


  /** Classes للـ badge حسب statut */
  badgeClass(statut: string): string {
    switch (statut) {
      case 'pending':   return 'badge bg-warning text-dark';
      case 'prepared':  return 'badge bg-info text-dark';
      case 'delivered': return 'badge bg-success';
      case 'cancelled': return 'badge bg-danger';
      default:          return 'badge bg-secondary';
    }
  }
}
