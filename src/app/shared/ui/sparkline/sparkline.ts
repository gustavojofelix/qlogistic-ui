import { Component, Input, computed } from '@angular/core';

@Component({
  selector: 'app-sparkline',
  standalone: true,
  templateUrl: './sparkline.html',
  styleUrls: ['./sparkline.css'],
})
export class Sparkline {
  @Input() data: number[] = [];
  @Input() height = 64;
  width = 260;

  viewBox = computed(() => `0 0 ${this.width} ${this.height}`);
  path = computed(() => {
    const d = this.data;
    const n = d.length;
    if (!n) return '';
    const W = this.width,
      H = this.height,
      P = 6;
    const min = Math.min(...d),
      max = Math.max(...d);
    const pad = (max - min) * 0.1 || 1;
    const yMin = min - pad,
      yMax = max + pad;
    const xStep = (W - P * 2) / Math.max(n - 1, 1);
    const y = (v: number) => H - P - ((v - yMin) / (yMax - yMin)) * (H - P * 2);
    return 'M ' + d.map((v, i) => `${P + i * xStep} ${y(v)}`).join(' L ');
  });
}
