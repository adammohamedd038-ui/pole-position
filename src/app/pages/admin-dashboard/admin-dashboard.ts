import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  stats = [
    { title: 'Total Drivers', value: 20, icon: '🏎️' },
    { title: 'Total Teams', value: 10, icon: '🏁' },
    { title: 'Total Races', value: 24, icon: '🏆' },
    { title: 'Registered Users', value: 150, icon: '👥' }
  ];

  recentRaces = [
    { name: 'Australian Grand Prix', date: '2026-03-08', status: 'Completed' },
    { name: 'Chinese Grand Prix', date: '2026-03-15', status: 'Completed' },
    { name: 'Japanese Grand Prix', date: '2026-03-29', status: 'Upcoming' },
    { name: 'Bahrain Grand Prix', date: '2026-04-12', status: 'Upcoming' }
  ];

  activities = [
    'New user registered',
    'Driver information updated',
    'New race added',
    'Team information updated'
  ];
}