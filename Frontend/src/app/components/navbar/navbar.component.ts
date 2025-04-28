import { Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '@/core/services';
import { Router } from '@angular/router';
import { AlertasService } from '@/core/services/alertas/alertas.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @ViewChild('toggle', { static: false }) toggle!: ElementRef<HTMLInputElement>;
  private authService = inject(AuthService);
  private router = inject(Router);
  private alertasService = inject(AlertasService);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const targetElement = event.target as HTMLElement;

    if (this.toggle?.nativeElement.checked && !this.isClickInsideDropdown(targetElement)) {
      this.toggle.nativeElement.checked = false;
    }
  }

  private isClickInsideDropdown(target: HTMLElement): boolean {
    const dropdownElement = this.toggle.nativeElement.closest('.dropdown');
    return dropdownElement?.contains(target) ?? false;
  }

  isLogged(): boolean {
    return this.authService.isLogged();
  }

  getUsername(): string | null {
    return this.authService.getUsername();
  }

  click_logout(): void {
    this.alertasService.confirmLogout().then((result) => {
      if (result.isConfirmed) {
        this.authService.logout();
        this.toggleMenuOff();
        this.alertasService.success('Hasta pronto', 'Su sesión ha finalizado.');
        this.router.navigate(['/session']);
      }
    });
  }

  isAdmin(): boolean {
    const res = this.authService.getUserData();
    return res && res.role_id == 30;
  }

  navigate(route: string): void {
    this.toggleMenuOff();
    this.router.navigate([route]);
  }

  private toggleMenuOff(): void {
    if (this.toggle?.nativeElement.checked) {
      this.toggle.nativeElement.checked = false;
    }
  }
}