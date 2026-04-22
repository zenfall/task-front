import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({ templateUrl: './login.component.html' })
export class LoginComponent {
  credentials = { email: '', password: '' };
  constructor(private auth: AuthService, private router: Router) {}
  onSubmit() {
    this.auth.login(this.credentials).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => alert('Erreur de connexion')
    });
  }
}
