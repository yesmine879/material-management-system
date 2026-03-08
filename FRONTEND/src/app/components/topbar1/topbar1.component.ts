import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-topbar1',
  templateUrl: './topbar1.component.html',
  styleUrls: ['./topbar1.component.scss']
})
export class Topbar1Component {
  responsableName: string = 'Responsable';

  constructor(private authService: AuthService, private router: Router) {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsed = JSON.parse(user);
        this.responsableName = parsed.nom ?? 'Responsable';
      } catch {
        this.responsableName = 'Responsable';
      }
    }
  }

  logout(): void {
    this.authService.logout();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
