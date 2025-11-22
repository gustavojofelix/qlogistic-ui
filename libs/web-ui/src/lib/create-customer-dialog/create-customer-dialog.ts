import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-create-customer-dialog',
  imports: [CommonModule],
  templateUrl: './create-customer-dialog.html',
  styleUrl: './create-customer-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateCustomerDialog {}
