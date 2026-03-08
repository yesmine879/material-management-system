import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  mot_de_passe: string = '';
  errorMessage: string = '';
  isSubmitting: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.isSubmitting = true;

    const credentials = {
      email: this.email,
      mot_de_passe: this.mot_de_passe
    };

    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        localStorage.setItem('user', JSON.stringify(res.user));
        if (res.user.role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        } else if (res.user.role === 'responsable') {
          this.router.navigate(['/responsable-dashboard']);
        }
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Email ou mot de passe incorrect';
      }
    });
  }
}
