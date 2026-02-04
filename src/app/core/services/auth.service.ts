import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  constructor(private router: Router){

  }

  private readonly AUTH_KEY = 'isLoggedIn';

  private authState$ = new BehaviorSubject<boolean>(
    localStorage.getItem(this.AUTH_KEY) === 'true'
  );

  isAuthenticated(): boolean {
    return this.authState$.value;
  }

  authChanges() {
    return this.authState$.asObservable();
  }

  login(): void {
    localStorage.setItem(this.AUTH_KEY, 'true');
    this.authState$.next(true);
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    this.authState$.next(false);
    this.router.navigate(['/auth/login']);
  }

}
