import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '@/core/services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AlertasService } from '@/core/services/alertas/alertas.service';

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
  private alertasService = inject(AlertasService);

  isLogged(): boolean {
    return this.authService.isLogged()};
  getUsername(): string | null {return this.authService.getUsername()};


  click_logout(): void {
    this.alertasService.confirmLogout().then((result) => {
      if (result.isConfirmed) {
        this.authService.logout();
        if (this.toggle?.nativeElement?.checked) {
          this.toggle.nativeElement.checked = false;
        }
        this.alertasService.success('Hasta pronto', 'Su sesión ha finalizado.')
        this.router.navigate(['/session']);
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
