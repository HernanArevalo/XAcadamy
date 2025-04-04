import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatInputModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username : string = '';
  password : string = '';

  constructor(
    private router : Router,
    private authService : AuthService
  ){}

  submitForm(form: NgForm) {
    if(form.valid)

      //Validar el logueo y abrir la sesión

      this.router.navigate(['/reserva'])
  }

  irRegistrar() {
    this.router.navigate(['/register']);
  }
}
