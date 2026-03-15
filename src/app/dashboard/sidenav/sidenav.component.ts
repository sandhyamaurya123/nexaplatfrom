import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {

  constructor(public router: Router) {}

  menuItems = [
    {
      section: 'BANKING',
      items: [
        { label: 'Dashboard', icon: '📊', route: '/dashboard' }
      ]
    },
    {
      section: 'PAYMENT PARTNERS',
      items: [
        { label: 'Payment Partner', icon: '👥', route: '/dashboard/payment' }
      ]
    },
    {
      section: 'TRANSACTIONS',
      items: [
        { label: 'Collection', icon: '⬇', route: '/dashboard/collection' },
        { label: 'Payout', icon: '⬆', route: '/dashboard/payout' }
      ]
    }
  ];

  navigate(route: string) {
    this.router.navigate([route]);
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }
}