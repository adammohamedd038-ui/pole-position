import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import Chart from 'chart.js/auto';import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [NgFor, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnDestroy {
  stats = [
    { icon: '🏎️', value: 20, title: 'Drivers' },
    { icon: '🛠️', value: 10, title: 'Teams' },
    { icon: '🏁', value: 24, title: 'Races' },
    { icon: '📍', value: 24, title: 'Circuits' },
  ];

  recentRaces = [
    { name: 'Sample Grand Prix A', date: '8 Nov 2026', status: 'Completed' },
    { name: 'Sample Grand Prix B', date: '22 Nov 2026', status: 'Completed' },
    { name: 'Sample Grand Prix C', date: '6 Dec 2026', status: 'Upcoming' },
  ];

  activities = [
    'Driver profile updated',
    'New race added',
    'Team information edited',
  ];

    private canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('raceChart');
  private chart?: Chart;

  constructor() {
    afterNextRender(() => {
      const completed = this.recentRaces.filter(r => r.status === 'Completed').length;
      const upcoming = this.recentRaces.filter(r => r.status === 'Upcoming').length;

      this.chart = new Chart(this.canvas().nativeElement, {
        type: 'bar',
        data: {
          labels: ['Completed', 'Upcoming'],
          datasets: [{ label: 'Races', data: [completed, upcoming], backgroundColor: '#e10600' }],
        },
        options: { scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
      });
    });
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }
}