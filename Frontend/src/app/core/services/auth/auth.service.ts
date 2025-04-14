import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, take } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isAuthenticated = false;
  private authToken: string | null = null;
  private apiURL = 'http://localhost:3000/sessions' // VER  private apiURL = environment.apiUrl + 'login';
  private username : string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  isLogged(): boolean {return this.isAuthenticated}
  getUsername():string| null { return this.username};
  getToken():string| null { return this.authToken};

  logout():void {
    this.isAuthenticated=false;
    this.authToken= null;
    this.router.navigate(['/']);
  };

  async loginUser(username: string, password: string): Promise<any> {
    var res$ = this.http.post(this.apiURL, { username, password }).pipe(take(1));
    const data:any = await lastValueFrom(res$);

    if (data.status == 200){
      this.setSession(data);
    }
    return data;
  }

  setSession(body : any): void {
    if (body.token && body.username){
      this.isAuthenticated=true;
      this.authToken=body.token;
      this.username= body.username;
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
}
