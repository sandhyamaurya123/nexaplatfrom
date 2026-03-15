import { Routes } from '@angular/router';
import { CommonLayoutComponent } from './common-layout/common-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DomoComponent } from './domo/domo.component';



export const DashboardRoutes: Routes = [
  {
    path: '',
    component: CommonLayoutComponent,
    children: [
      // {
      //   path: 'home',
      //   loadComponent: () =>
      //     import('./home/home.component').then(m => m.HomeComponent)
      // }
      {
        path: '',
        component: CommonLayoutComponent,
        children: [
          {
            path: 'dashboard',
            component: DashboardComponent
          },
          {
            path: 'domo',
            component: DomoComponent
          }
        ]
      }
    ]








  }
];
