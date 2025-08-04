import { Routes } from '@angular/router';
import { TableView } from './components/table-view/table-view';
import { DetailsView } from './components/details-view/details-view';

export const routes: Routes = [
  { path: '', component: TableView },
  { path: 'details', component: DetailsView}
];
