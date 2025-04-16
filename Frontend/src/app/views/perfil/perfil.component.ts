import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

  userData = {
    firstname: '',
    lastname: '',
    phone:'',
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    ){}

  ngOnInit(): any {
  }


    submitForm(form: NgForm) {
    if(form.valid)
      console.log('Ver Actualización de datos');
  }


}
