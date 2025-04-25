import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '@/core/services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @ViewChild('toggle') toggle!: ElementRef<HTMLInputElement>;
  private authService = inject(AuthService);
  private router = inject(Router);

  isLogged(): boolean {
    return this.authService.isLogged()};
  getUsername(): string | null {return this.authService.getUsername()};


  click_logout(): void {
    Swal.fire({
      title: '¿Cerrar sesión?',
      icon: 'warning',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Confirmar',
      confirmButtonColor: '#778859',
      allowOutsideClick: true,
      showCloseButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.logout();
        if (this.toggle?.nativeElement?.checked) {
          this.toggle.nativeElement.checked = false;
        }
        this.router.navigate(['/session']);
        Swal.fire({
          title:  '¡Hasta pronto!',
          text:  'Su sesión fue finalizada.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#778859'
        });
      }
    });
  }

  isAdmin(){
    const res = this.authService.getUserData()
    if(res && res.role_id == 30){
      return true
    };
    return false
  }

  navigate(route: string):void{
    this.router.navigate([route]);
  }
}
