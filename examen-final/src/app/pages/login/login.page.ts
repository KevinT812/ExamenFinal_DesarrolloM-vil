import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [IonicModule, ReactiveFormsModule, CommonModule],
  templateUrl: 'login.page.html'
})
export class LoginPage {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toast: ToastController
  ) {}

  async login() {
    this.auth.login(this.form.value).subscribe({
      next: () => this.router.navigate(['/home']),
      error: async () => {
        const t = await this.toast.create({
          message: 'Credenciales incorrectas',
          color: 'danger',
          duration: 2000
        });
        t.present();
      }
    });
  }
}
