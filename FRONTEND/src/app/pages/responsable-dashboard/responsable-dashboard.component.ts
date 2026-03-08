import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-responsable-dashboard',
  templateUrl: './responsable-dashboard.component.html',
  styleUrls: ['./responsable-dashboard.component.scss']
})
export class ResponsableDashboardComponent implements OnInit {
  
  stats = {
    commandes: 12,
    articles: 35,
    fournisseurs: 5
  };

  constructor() {}

  ngOnInit(): void {
    // بعد تربط مع الـ API تعمل هنا طلبات GET 
    // باش تجيب الإحصائيات الحقيقية من الباك
  }
}
