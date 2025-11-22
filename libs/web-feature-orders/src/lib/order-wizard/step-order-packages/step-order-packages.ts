import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatStepperModule } from '@angular/material/stepper';
import {
  PackageEditor,
  PackageEditorData,
} from './package-editor/package-editor';

export interface PackageDto {
  id?: string;
  label: string;
  weightKg?: number;
  dimensions?: string;
  notes?: string;
  status?: 'Pending' | 'Assigned' | 'Delivered';
}

@Component({
  selector: 'lib-step-order-packages',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatDividerModule,
    MatTooltipModule,
    MatStepperModule,
  ],
  templateUrl: './step-order-packages.html',
  styleUrls: ['./step-order-packages.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepOrderPackages {
  @Input({ required: true }) orderId!: string;
  @Output() done = new EventEmitter<void>();

  private dialog = inject(MatDialog);

  // Replace with API data later
  rows = signal<PackageDto[]>([
    {
      id: 'p-1',
      label: 'Box A',
      weightKg: 2.5,
      dimensions: '30x20x15',
      status: 'Pending',
    },
  ]);

  displayedColumns = ['label', 'weightKg', 'dimensions', 'status', 'actions'];

  hasRows = computed(() => this.rows().length > 0);

  add() {
    this.openEditor();
  }

  edit(row: PackageDto) {
    this.openEditor(row);
  }

  delete(row: PackageDto) {
    this.rows.set(this.rows().filter((r) => r !== row));
  }

  next() {
    if (!this.hasRows()) return;
    this.done.emit();
  }

  private openEditor(existing?: PackageDto) {
    const data: PackageEditorData = existing ?? {
      label: '',
      weightKg: undefined,
      dimensions: '',
      notes: '',
      status: 'Pending',
    };

    this.dialog
      .open(PackageEditor, { width: '520px', data })
      .afterClosed()
      .subscribe((result: PackageEditorData | undefined) => {
        if (!result) return;
        if (existing) {
          this.rows.set(
            this.rows().map((r) =>
              r === existing ? { ...existing, ...result } : r
            )
          );
        } else {
          const id = crypto.randomUUID?.() ?? String(Date.now());
          this.rows.set([{ ...result, id }, ...this.rows()]);
        }
      });
  }
}
