import { Component, Input } from '@angular/core';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './icon.html',
  styleUrls: ['./icon.css'],
})
export class Icon {
  @Input() name:
    | 'employees'
    | 'name'
    | 'clients'
    | 'projects'
    | 'events'
    | 'payroll'
    | 'reports' = 'employees';
  @Input() size = 40; // px
}
