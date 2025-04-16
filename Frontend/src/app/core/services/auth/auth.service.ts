import { registerUser } from '@/core/model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, take } from 'rxjs';
import { environment } from '../../../../environments';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isAuthenticated = false;
  private authToken: string | null = null;
  private apiURL = environment.apiUrl + 'sessions';
  private username: string | null = null;
  private userData: any = null;

  constructor(private http: HttpClient, private router: Router) {}

  isLogged(): boolean {
    return this.isAuthenticated;
  }
  getUsername(): string | null {
    return this.username;
  }
  getToken(): string | null {
    return this.authToken;
  }

  logout(): void {
    this.isAuthenticated = false;
    this.authToken = null;
    this.router.navigate(['/']);
  }

  async loginUser(username: string, password: string): Promise<any> {
    var res$ = this.http
      .post(this.apiURL, { username, password })
      .pipe(take(1));
    const data: any = await lastValueFrom(res$);
    console.log("RESPUESTA DATOS DE LA SESION: ",data)
    if (data.status == 200) {
      this.setSession(data);
    }
    return data;
  }

  setSession(body: any): void {
    if (body.token && body.username) {
      this.isAuthenticated = true;
      this.authToken = body.token;
      this.username = body.username;
      this.userData = body.user || body;
    }
  }

  async registerUser(userData: registerUser): Promise<any> {
    var res$ = this.http
      .post(`${this.apiURL}/registerUser`, userData)
      .pipe(take(1));
    const data: any = await lastValueFrom(res$);

    if (data.status == 200) {
      this.setSession(data);
    }
    return data;
  }

  getUserData(): any {
    return this.userData;
  }
}
