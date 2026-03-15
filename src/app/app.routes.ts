import { Routes } from '@angular/router';

export const routes: Routes = [

  // ✅ 1) Static routes first
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  },


  {
    path: ':alias',
    loadChildren: () =>
      import('./auth/auth.module').then((r) => r.AuthModule),
  },
 { path: "", redirectTo: "auth/login", pathMatch: "full" },
  { path: "**", redirectTo: "auth/login" }

];
