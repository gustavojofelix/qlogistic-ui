import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface CreateCustomerResult {
  id: string;
  name: string;
}

@Component({
  selector: 'lib-create-customer',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './create-customer.html',
  styleUrls: ['./create-customer.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateCustomer {
  private ref = inject(MatDialogRef<CreateCustomer, CreateCustomerResult>);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', Validators.required],
  });

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name!.trim();
    this.ref.close({ id: crypto.randomUUID?.() ?? String(Date.now()), name });
  }

  cancel() {
    this.ref.close();
  }
}
