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

  username : string = "alice@gmail.com";
  password : string = "secret";
  message="";

  error=true;

  constructor(
    private router : Router,
    private authService : AuthService
  ){}

  async submitForm(form: NgForm) {
    if(form.valid){
      let res = await this.authService.loginUser(this.username,this.password);  //pasar los datos del formulario

      if (res.status == 200) {
       this.error=false;
       this.message = 'Login Exitoso!';
       setTimeout(()=>{ this.router.navigate(['/reserva'])}, 300);
       }else
        this.message = 'Error al intentar loguearse.';
    }
  }

  irRegistrar() {
    this.router.navigate(['/register']);
  }
}
