import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommonLayoutComponent } from './common-layout/common-layout.component';
import { HeaderComponent } from './header/header.component';
import { SidenavComponent } from './sidenav/sidenav.component';
import { RouterModule } from '@angular/router';
import { DashboardRoutes } from './dashboard.routes';
import { DomoComponent } from './domo/domo.component';

@NgModule({
  declarations: [
    CommonLayoutComponent,
    HeaderComponent,
    SidenavComponent,
    DomoComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(DashboardRoutes)
  ]
})
export class DashboardModule { }