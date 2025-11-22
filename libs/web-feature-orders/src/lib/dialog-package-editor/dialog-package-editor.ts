import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-dialog-package-editor',
  imports: [CommonModule],
  templateUrl: './dialog-package-editor.html',
  styleUrl: './dialog-package-editor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogPackageEditor {}
