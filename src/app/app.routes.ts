import { Routes } from '@angular/router';
import { SituationComponent } from './situation.component';
import { MatyComponent } from './lot.component';
import { AtodyComponent } from './atody.component';

export const routes: Routes = [
    { path: 'situation', component: SituationComponent },
    { path: 'maty', component: MatyComponent },
    { path: 'atody', component: AtodyComponent }
]; 
