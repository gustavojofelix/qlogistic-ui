import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';

import { PackageList, PackageListItem } from '../package-list/package-list';
import { TrackingPanel } from '../tracking-panel/tracking-panel';

@Component({
  selector: 'lib-tracking-shell',
  standalone: true,
  imports: [CommonModule, MatDividerModule, PackageList, TrackingPanel],
  templateUrl: './tracking-shell.html',
  styleUrls: ['./tracking-shell.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackingShell {
  // dummy data — replace with API later
  packages = signal<PackageListItem[]>([
    {
      id: 'PKG-1001',
      label: 'Laptop Box',
      status: 'In Transit',
      lastUpdate: '10:42',
      driver: 'Alice M.',
    },
    {
      id: 'PKG-1002',
      label: 'Documents',
      status: 'Picked Up',
      lastUpdate: '10:15',
      driver: 'Bruno K.',
    },
    {
      id: 'PKG-1003',
      label: 'Spare Parts',
      status: 'Delayed',
      lastUpdate: '09:58',
      driver: 'Carla S.',
    },
    {
      id: 'PKG-1004',
      label: 'Medical Kit',
      status: 'Delivered',
      lastUpdate: '09:10',
      driver: 'Alice M.',
    },
  ]);

  selectedId = signal<string | null>('PKG-1001');

  onSelect(id: string) {
    this.selectedId.set(id);
  }
}
