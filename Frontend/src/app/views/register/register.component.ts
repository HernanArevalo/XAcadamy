import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { HeaderComponent } from '@/components';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatButtonModule, HeaderComponent],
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

      this.router.navigate(['/session'])
  }

  irLogin() {
    this.router.navigate(['/session']);  
  }
}
