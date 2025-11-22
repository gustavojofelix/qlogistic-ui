import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-orders-shell',
  imports: [CommonModule],
  templateUrl: './orders-shell.html',
  styleUrl: './orders-shell.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersShell {}
