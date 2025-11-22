import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-dialog-confirm-delete',
  imports: [CommonModule],
  templateUrl: './dialog-confirm-delete.html',
  styleUrl: './dialog-confirm-delete.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogConfirmDelete {}
