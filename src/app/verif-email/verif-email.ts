import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { User } from '../model/User.model';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-verif-email',
  imports: [FormsModule],
  templateUrl: './verif-email.html',
})
export class VerifEmail implements OnInit {
  code: string = '';
  user: User = new User();
  err = '';
  constructor(
    private route: ActivatedRoute,
    private authService: Auth,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.user = this.authService.regitredUser;
  }
  onValidateEmail() {
    this.authService.validateEmail(this.code).subscribe({
      next: (res) => {
        alert('Login successful');
        this.authService.login(this.user).subscribe({
          next: (data) => {
            let jwToken = data.headers.get('Authorization')!;
            this.authService.saveToken(jwToken);
            this.router.navigate(['/']);
          },
          error: (err: any) => {
            console.log(err);
          },
        });
      },
      error: (err: any) => {
        if (err.error.errorCode == 'INVALID_TOKEN') this.err = 'Code invalide!';
        if (err.error.errorCode == 'EXPIRED_TOKEN') {
          this.err = 'Code a expiré!';
        }
        console.log(err.errorCode);
      },
    });
  }
}
