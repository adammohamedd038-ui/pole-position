
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Drivers } from './pages/drivers/drivers';
import { DriverDetails } from './pages/driver-details/driver-details';
import { Teams } from './pages/teams/teams';
import { TeamDetails} from './pages/team-details/team-details';
import { Races } from './pages/races/races';
import { RaceDetails } from './pages/race-details/race-details';
import { Circuits } from './pages/circuits/circuits';
import { CircuitDetails } from './pages/circuit-details/circuit-details';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { News } from './pages/news/news';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'admin-dashboard', component: AdminDashboard },
  { path: 'drivers', component: Drivers },
  { path: 'driver-details', component: DriverDetails },
  { path: 'teams', component: Teams},
  { path: 'team-details', component: TeamDetails },
  { path: 'races', component: Races },
  { path: 'race-details', component: RaceDetails },
  { path: 'circuits', component: Circuits },
  { path: 'circuit-details', component: CircuitDetails },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'news', component: News },
  { path: '**', redirectTo: '' },
];
