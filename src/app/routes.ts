import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';

// All legacy entry points open the same radio, with a different initial selection.
export const routes: Routes = [{ path: '**', component: HomeComponent }];
