import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent {

  adminName: string = 'Admin';   // تقدر تجيب الاسم من localStorage أو API
  notificationsCount: number = 0; // Placeholder للـ badge

  constructor(private authService: AuthService, private router: Router) {
    // تجيب اسم اليوزر من localStorage إذا موجود
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        this.adminName = parsedUser.nom ?? 'Admin';
      } catch {
        this.adminName = 'Admin';
      }
    }
  }

  logout(): void {
  this.authService.logout(); // ترجع void
  this.clearStorage();
  this.router.navigate(['/login']);
}


  private clearStorage(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
}
