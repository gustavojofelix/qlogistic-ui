import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-company-select',
  imports: [CommonModule],
  templateUrl: './company-select.html',
  styleUrl: './company-select.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanySelect {}
