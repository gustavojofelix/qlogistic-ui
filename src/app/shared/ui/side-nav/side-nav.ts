import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgForOf } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';

type Item = { key: string; icon?: string; link?: string };
type Section = { key: string; items: Item[] };

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgForOf, TranslocoPipe],
  templateUrl: './side-nav.html',
  styleUrls: ['./side-nav.css'],
})
export class SideNav {
  sections: Section[] = [
    {
      key: 'operations',
      items: [
        { key: 'notifications', icon: '🔔', link: '/notifications' },
        { key: 'emails', icon: '✉️', link: '/emails' },
        { key: 'orders', icon: '📦', link: '/orders' },
        { key: 'tracking', icon: '📍', link: '/orders/tracking' },
        { key: 'drivers', icon: '🚚', link: '/drivers' },
      ],
    },
    {
      key: 'accounting',
      items: [
        { key: 'vehicles', icon: '🚗', link: '/vehicles' },
        { key: 'fuelCards', icon: '🪪', link: '/fuel-cards' },
        { key: 'acctNotifications', icon: '🔔', link: '/acct-notifications' },
        { key: 'driversPay', icon: '💳', link: '/drivers-pay' },
      ],
    },
    {
      key: 'informational',
      items: [
        { key: 'company', icon: '🏢', link: '/company' },
        { key: 'contracts', icon: '📄', link: '/contracts' },
        { key: 'driver', icon: '🧑‍✈️', link: '/driver' },
      ],
    },
  ];
}
