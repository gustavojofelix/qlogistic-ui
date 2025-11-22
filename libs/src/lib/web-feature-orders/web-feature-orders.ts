import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-web-feature-orders',
  imports: [CommonModule],
  templateUrl: './web-feature-orders.html',
  styleUrl: './web-feature-orders.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebFeatureOrders {}
