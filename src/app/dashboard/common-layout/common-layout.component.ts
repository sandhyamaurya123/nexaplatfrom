import { Component } from '@angular/core';


@Component({
  selector: 'app-common-layout',
 
  templateUrl: './common-layout.component.html',
  styleUrl: './common-layout.component.scss',

})
export class CommonLayoutComponent {


   isSidebarCollapsed = false;

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
