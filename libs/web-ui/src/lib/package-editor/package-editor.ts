import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-package-editor',
  imports: [CommonModule],
  templateUrl: './package-editor.html',
  styleUrl: './package-editor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageEditor {}
