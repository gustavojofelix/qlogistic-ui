import { Component, inject } from '@angular/core';
import { LineChart } from '../../shared/ui/line-chart/line-chart';
import { Sparkline } from '../../shared/ui/sparkline/sparkline';
import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Icon } from '../../shared/ui/icon/icon';
import { TranslocoPipe } from '@jsverse/transloco';

// If your Icon component exports the type, prefer:
// import type { IconName } from '../../shared/ui/icon/icon';

// Otherwise declare it here to match your Icon @Input() name type:
type IconName =
  | 'employees'
  | 'clients'
  | 'projects'
  | 'events'
  | 'payroll'
  | 'reports';

type Theme = 'blue' | 'orange' | 'red' | 'green';
type KpiKey =
  | 'employees'
  | 'clients'
  | 'projects'
  | 'events'
  | 'payroll'
  | 'reports';

type Kpi = {
  key: string;
  value: string;
  icon: string;
  theme: 'blue' | 'orange' | 'red' | 'green';
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LineChart, Sparkline, NgForOf, Icon, TranslocoPipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard {
  // Use `satisfies` to keep literal types + validation (TS 4.9+)
  kpis = [
    { key: 'employees', value: '96', icon: 'employees', theme: 'blue' },
    { key: 'clients', value: '3,650', icon: 'clients', theme: 'orange' },
    { key: 'projects', value: '356', icon: 'projects', theme: 'blue' },
    { key: 'events', value: '696', icon: 'events', theme: 'red' },
    { key: 'payroll', value: '$96k', icon: 'payroll', theme: 'green' },
    { key: 'reports', value: '59', icon: 'reports', theme: 'blue' },
  ] as const satisfies readonly Kpi[];

  // dummy chart data (replace with API later)
  revenueLabels = [
    '16/08',
    '17/08',
    '18/08',
    '19/08',
    '20/08',
    '21/08',
    '22/08',
  ];
  revenue = [12, 26, 22, 34, 18, 12, 9];

  monthlyEarnings = [5.8, 6.1, 6.0, 6.4, 6.6, 6.7, 6.82];

  http = inject(HttpClient);
  constructor() {
    this.http
      .get<{ labels: string[]; values: number[] }>('/data/revenue.json')
      .subscribe((d) => {
        this.revenueLabels = d.labels;
        this.revenue = d.values;
      });
  }
}
