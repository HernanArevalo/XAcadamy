import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { HeaderComponent } from '@/components';
import { AuthService } from '@/core/services';
import { registerUser } from '@/core/model';
import { stringify } from 'node:querystring';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatButtonModule,
    HeaderComponent,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  userData: registerUser = {
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    phone: '',
  };
  message = '';
  error = false;

  constructor(
    //private userService: UserService,
    private authService: AuthService,

    private router: Router
  ) {}

  async submitForm(form: NgForm) {
    const { firstname, lastname, phone, email, password } = this.userData;
  
    if (!firstname || !lastname || !phone || !email || !password) {
      this.error = true;
      this.message = 'Todos los campos son obligatorios.';
      return;
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.error = true;
      this.message = 'El email no tiene un formato válido.';
      return;
    }
  
    if (password.length < 6) {
      this.error = true;
      this.message = 'La contraseña debe tener al menos 6 caracteres.';
      return;
    }
    if (isNaN(Number(phone))) {
      this.error = true;
      this.message = 'El teléfono debe contener solo números.';
      return;
    }
  
    try {
      const res = await this.authService.registerUser(this.userData);
  
      if (res.message === 'create user successful') {
        this.error = false;
        this.message = 'Usuario creado!';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 300);
      } else {
        this.error = true;
        this.message = 'Error al intentar registrarse.';
      }
    } catch (err) {
      this.error = true;
      this.message = 'Ocurrió un error inesperado.';
      console.error(err);
    }
  }
  

  irLogin() {
    this.router.navigate(['/session']);
  }
}
