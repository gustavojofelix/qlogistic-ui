import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { FormsModule } from '@angular/forms';

export type PackageStatus =
  | 'Picked Up'
  | 'In Transit'
  | 'Delayed'
  | 'Delivered';

export interface PackageListItem {
  id: string;
  label: string;
  status: PackageStatus;
  lastUpdate: string;
  driver: string;
}

@Component({
  selector: 'lib-package-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
  ],
  templateUrl: './package-list.html',
  styleUrls: ['./package-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageList {
  @Input({ required: true }) items: PackageListItem[] = [];
  @Input() selectedId: string | null = null;

  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() select = new EventEmitter<string>();

  q = signal('');
  filtered = computed(() => {
    const term = this.q().toLowerCase().trim();
    if (!term) return this.items;
    return this.items.filter(
      (i) =>
        i.id.toLowerCase().includes(term) ||
        i.label.toLowerCase().includes(term) ||
        i.driver.toLowerCase().includes(term) ||
        i.status.toLowerCase().includes(term)
    );
  });

  onSelect(id: string) {
    this.select.emit(id);
  }
}
