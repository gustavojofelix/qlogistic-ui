import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'lib-confirm-assign',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './confirm-assign.html',
  styleUrls: ['./confirm-assign.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmAssign {
  ref = inject(MatDialogRef<ConfirmAssign>);
  data = inject<{ driverName: string }>(MAT_DIALOG_DATA);

  cancel() {
    this.ref.close(false);
  }

  ok() {
    this.ref.close(true);
  }
}
