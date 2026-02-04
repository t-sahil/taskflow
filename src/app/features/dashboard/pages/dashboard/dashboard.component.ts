import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  
  constructor(
    private authService: AuthService
  ){}

  ngOnInit(): void {

  }

  logout(): void {
    this.authService.logout();
  }
}
