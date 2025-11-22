import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-create-company-dialog',
  imports: [CommonModule],
  templateUrl: './create-company-dialog.html',
  styleUrl: './create-company-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateCompanyDialog {}
