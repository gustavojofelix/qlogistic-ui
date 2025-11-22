import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-create-driver-dialog',
  imports: [CommonModule],
  templateUrl: './create-driver-dialog.html',
  styleUrl: './create-driver-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateDriverDialog {}
