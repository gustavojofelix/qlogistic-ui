import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Output,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import {
  CreateCustomer,
  CreateCustomerResult,
} from './create-customer/create-customer';

export interface OrderAddressDto {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export interface OrderDetailsDto {
  reference?: string;
  customerId: string;
  serviceType: 'Standard' | 'Express' | 'SameDay';
  pickupDate?: string; // ISO
  notes?: string;
  priority?: boolean;
  pickupAddress: OrderAddressDto;
  deliveryAddress: OrderAddressDto;
}

@Component({
  selector: 'lib-step-order-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    // material
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatDialogModule,
  ],
  templateUrl: './step-order-details.html',
  styleUrls: ['./step-order-details.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepOrderDetails {
  @Output() done = new EventEmitter<OrderDetailsDto>();

  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);

  customers = signal<Array<{ id: string; name: string }>>([
    { id: 'c-001', name: 'Acme Ltd.' },
    { id: 'c-002', name: 'Globex Corp.' },
  ]);

  serviceTypes: Array<OrderDetailsDto['serviceType']> = [
    'Standard',
    'Express',
    'SameDay',
  ];

  form: FormGroup = this.fb.group({
    reference: [''],
    customerId: ['', Validators.required],
    serviceType: ['Standard', Validators.required],
    pickupDate: [null],
    notes: [''],
    priority: [false],
    pickupAddress: this.addressGroup(),
    deliveryAddress: this.addressGroup(),
  });

  // convenience getters (nicer template + avoids stringly-typed paths)
  get pickupAddress() {
    return this.form.get('pickupAddress') as FormGroup;
  }
  get deliveryAddress() {
    return this.form.get('deliveryAddress') as FormGroup;
  }

  private addressGroup() {
    return this.fb.group({
      line1: ['', Validators.required],
      line2: [''],
      city: ['', Validators.required],
      state: [''],
      postalCode: [''],
      country: ['Mozambique', Validators.required],
    });
  }

  copyPickupToDelivery() {
    this.deliveryAddress.patchValue(this.pickupAddress.value ?? {});
  }

  createCustomer() {
    this.dialog
      .open(CreateCustomer, { width: '420px' })
      .afterClosed()
      .subscribe((res: CreateCustomerResult | undefined) => {
        if (!res) return;
        // add to list and select it
        this.customers.set([
          { id: res.id, name: res.name },
          ...this.customers(),
        ]);
        this.form.get('customerId')?.setValue(res.id);
      });
  }

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.value;
    const payload: OrderDetailsDto = {
      reference: raw.reference ?? undefined,
      customerId: raw.customerId!,
      serviceType: raw.serviceType!,
      pickupDate: raw.pickupDate
        ? new Date(raw.pickupDate).toISOString()
        : undefined,
      notes: raw.notes ?? undefined,
      priority: !!raw.priority,
      pickupAddress: raw.pickupAddress!,
      deliveryAddress: raw.deliveryAddress!,
    };
    this.done.emit(payload);
  }
}
