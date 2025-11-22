import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-driver-select',
  imports: [CommonModule],
  templateUrl: './driver-select.html',
  styleUrl: './driver-select.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DriverSelect {}
