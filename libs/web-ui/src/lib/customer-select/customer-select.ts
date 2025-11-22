import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-customer-select',
  imports: [CommonModule],
  templateUrl: './customer-select.html',
  styleUrl: './customer-select.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerSelect {}
