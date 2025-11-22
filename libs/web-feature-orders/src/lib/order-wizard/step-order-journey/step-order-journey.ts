import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { ConfirmAssign } from './confirm-assign/confirm-assign';

export interface JourneyDto {
  driverId: string;
  startDate?: string; // ISO
  notes?: string;
}

@Component({
  selector: 'lib-step-order-journey',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatDividerModule,
    MatProgressBarModule,
  ],
  templateUrl: './step-order-journey.html',
  styleUrls: ['./step-order-journey.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepOrderJourney {
  @Input({ required: true }) orderId!: string;
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() finish = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);

  loading = signal(false);

  // TODO: replace with API call
  drivers = signal<Array<{ id: string; name: string }>>([
    { id: 'd-001', name: 'Alice M.' },
    { id: 'd-002', name: 'Bruno K.' },
    { id: 'd-003', name: 'Carla S.' },
  ]);

  form = this.fb.group({
    driverId: ['', Validators.required],
    startDate: [null], // Date
    notes: [''],
  });

  get driverIdCtrl() {
    return this.form.controls.driverId;
  }

  assignAll() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.value;
    const payload: JourneyDto = {
      driverId: raw.driverId!,
      startDate: raw.startDate
        ? new Date(raw.startDate).toISOString()
        : undefined,
      notes: raw.notes ?? undefined,
    };

    const driverName =
      this.drivers().find((d) => d.id === payload.driverId)?.name ??
      'selected driver';

    this.dialog
      .open(ConfirmAssign, {
        width: '420px',
        data: { driverName },
      })
      .afterClosed()
      .subscribe((ok: boolean) => {
        if (!ok) return;

        // Simulate async calls
        this.loading.set(true);
        Promise.resolve().then(() => {
          // TODO:
          // journeyApi.createOrUpdate(this.orderId, payload)
          //   .pipe(switchMap(() => orderApi.assignAllPackages(this.orderId, payload.driverId)))
          //   .subscribe({ next: () => { this.loading.set(false); this.finish.emit(); }, error: () => this.loading.set(false) });
          this.loading.set(false);
          this.finish.emit();
        });
      });
  }
}
