import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-dialog-assign-driver',
  imports: [CommonModule],
  templateUrl: './dialog-assign-driver.html',
  styleUrl: './dialog-assign-driver.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogAssignDriver {}
