import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { User } from '../model/User.model';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  user = new User();
  err: number = 0;
  erreur: boolean = false;
  message: string = 'login ou mot de passe erronés..';
  constructor(
    private authService: Auth,
    private router: Router,
  ) {}

  ngOnInit() {}

  onLoggedin() {
    this.authService.login(this.user).subscribe({
      next: (data) => {
        let jwToken = data.headers.get('Authorization')!;
        this.authService.saveToken(jwToken);
        this.router.navigate(['/']);
      },
      error: (err: any) => {
        this.err = 1;
        if (err.error.errorCause == 'disabled')
          this.message = 'Utilisateur désactivé, Veuillez contacter votre Administrateur';
      },
    });
  }
}
