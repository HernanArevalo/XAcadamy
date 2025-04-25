import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '@/core/services';
import { HeaderComponent } from '@/components';
import Swal from 'sweetalert2';
import { AlertasService } from '@/core/services/alertas/alertas.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatInputModule, HeaderComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username : string = "elias@gmail.com";
  password : string = "123456";
  message="";

  error=true;

  constructor(
    private router : Router,
    private authService : AuthService,
    private alertasService : AlertasService
  ){}

  async submitForm(form: NgForm) {
    if(form.valid){
      let res = await this.authService.loginUser(form.value.username,form.value.password);

      if (res.status == 200){
        this.alertasService.success('¡Bienvenido!', 'Login exitoso.');
        setTimeout(()=>{ this.router.navigate(['/reservations/list'])}, 300);
      }else
        this.alertasService.error('¡No se pudo iniciar sesión!', 'Verifique sus credenciales.');
    }
  }

  irRegistrar() {
    this.router.navigate(['/register']);
  }
}
