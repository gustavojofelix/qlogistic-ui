import {
  ChangeDetectionStrategy,
  Component,
  Input,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { MapView, PackageJourney } from '../map-view/map-view';
import { VideoFeed } from '../video-feed/video-feed';

@Component({
  selector: 'lib-tracking-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MapView,
    VideoFeed,
  ],
  templateUrl: './tracking-panel.html',
  styleUrls: ['./tracking-panel.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackingPanel {
  @Input({ required: true }) packageId!: string;

  // Realistic multi-journey demo data
  journeys = signal<PackageJourney[]>([
    {
      id: 'J1',
      start: { lat: -25.9749, lng: 32.5746 }, // Jardim dos Namorados
      end: { lat: -25.9663, lng: 32.5869 }, // Alto Maé B
      path: [
        { lat: -25.9749, lng: 32.5746 }, // Jardim dos Namorados
        { lat: -25.971, lng: 32.578 }, // mid route
        { lat: -25.9685, lng: 32.5825 }, // approach
        { lat: -25.9663, lng: 32.5869 }, // Alto Maé B
      ],
    },
    {
      id: 'J2',
      start: { lat: -25.9663, lng: 32.5869 }, // Alto Maé B
      end: { lat: -25.924, lng: 32.6409 }, // Costa do Sol (final destination)
      path: [
        { lat: -25.9663, lng: 32.5869 },
        { lat: -25.952, lng: 32.6 },
        { lat: -25.9405, lng: 32.62 },
        { lat: -25.924, lng: 32.6409 }, // Costa do Sol
      ],
    },
  ]);

  details = signal({
    driver: 'Alice M.',
    vehicle: 'Truck #7',
    lastKnown: '10:42',
  });
}
