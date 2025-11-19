import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {
  loading = false;
  error?: string;

  constructor(private authService: AuthService) {}

  onGoogleSignIn(): void {
    this.loading = true;
    this.error = undefined;
    this.authService.googleSignIn(
      res => {
        this.loading = false;
        console.log('Logged in, backend response:', res);
      },
      err => {
        this.loading = false;
        this.error = err?.message || String(err);
        console.error('Google sign-in error', err);
      }
    );
  }

}
