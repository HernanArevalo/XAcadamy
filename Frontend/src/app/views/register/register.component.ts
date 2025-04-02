import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  constructor(
    //private userService: UserService,
    private router: Router
  ){}


  submitForm(form: NgForm) {
    if(form.valid)

      //Validar datos e ir al loguin

      this.router.navigate(['/login'])
  }

  irLogin() {
    this.router.navigate(['/login']);  //Crear registro
  }
}
