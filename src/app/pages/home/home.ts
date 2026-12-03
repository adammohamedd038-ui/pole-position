import { Component } from '@angular/core';
import { Standings } from './standings/standings';

@Component({
   
  imports: [Standings],
  
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
