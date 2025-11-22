import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-orders-list',
  imports: [CommonModule],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersList {}
