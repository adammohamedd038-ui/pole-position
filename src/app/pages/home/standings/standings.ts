import { Component } from '@angular/core';

@Component({
  selector: 'app-standings',
  templateUrl: './standings.html',
  styleUrl: './standings.css',
})
export class Standings {
  updated = 'After Qatar GP, 29 Nov 2026';

  drivers = [
    { name: 'Kimi Antonelli', team: 'Mercedes', points: 427 },
    { name: 'Max Verstappen', team: 'Red Bull', points: 316 },
    { name: 'George Russell', team: 'Mercedes', points: 282 },
    { name: 'Lewis Hamilton', team: 'Ferrari', points: 275 },
    { name: 'Lando Norris', team: 'McLaren', points: 274 },
    { name: 'Charles Leclerc', team: 'Ferrari', points: 256 },
    { name: 'Oscar Piastri', team: 'McLaren', points: 182 },
    { name: 'Isack Hadjar', team: 'Red Bull', points: 126 },
    { name: 'Liam Lawson', team: 'Racing Bulls', points: 91 },
    { name: 'Pierre Gasly', team: 'Alpine', points: 52 },
  ];

  teams = [
    { name: 'Mercedes', points: 709 },
    { name: 'Ferrari', points: 531 },
    { name: 'Red Bull', points: 456 },
    { name: 'McLaren', points: 456 },
    { name: 'Racing Bulls', points: 116 },
    { name: 'Alpine', points: 87 },
    { name: 'Haas', points: 31 },
    { name: 'Audi', points: 29 },
    { name: 'Williams', points: 16 },
    { name: 'Aston Martin', points: 7 },
    { name: 'Cadillac', points: 0 },
  ];
}