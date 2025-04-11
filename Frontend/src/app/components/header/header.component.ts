import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @ViewChild('toggle') toggle!: ElementRef<HTMLInputElement>;
  private authService = inject(AuthService);
  private router = inject(Router);

  isLogged(): boolean {
    return this.authService.isLogged()};
  getUsername(): string | null {return this.authService.getUsername()};


  click_logout(): void {
   this.authService.logout();
   if (this.toggle?.nativeElement?.checked) {
    this.toggle.nativeElement.checked = false;
  }
   this.router.navigate(['/session']);
  }

  navigate(route: string):void{
    this.router.navigate([route]);
  }
}
