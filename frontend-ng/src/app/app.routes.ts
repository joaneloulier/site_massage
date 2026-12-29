import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Contact } from './pages/contact/contact';
import { Prestations } from './pages/prestations/prestations';
import { Reserver } from './pages/reserver/reserver';


export const routes: Routes = [
  {
    path: '',
    component: Accueil,
    title: 'Accueil',
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact',
  },
  {
    path: 'prestations',
    component: Prestations,
    title: 'Prestations',
  },
  {
    path: 'reserver',
    component: Reserver,
    title: 'Réserver',
  },
];
