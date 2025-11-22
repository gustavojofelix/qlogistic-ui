import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-dialog-order-packages',
  imports: [CommonModule],
  templateUrl: './dialog-order-packages.html',
  styleUrl: './dialog-order-packages.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogOrderPackages {}
