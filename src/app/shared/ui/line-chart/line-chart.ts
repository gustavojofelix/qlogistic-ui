import { Component, Input, computed } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './line-chart.html',
  styleUrls: ['./line-chart.css'],
})
export class LineChart {
  @Input() data: number[] = [];
  @Input() labels: string[] = [];
  @Input() height = 240;
  @Input() padding = 28; // chart inner padding
  @Input() stroke = 2;
  @Input() fill = true;

  width = 600; // svg viewbox width (scales responsively via CSS)
  viewBox = computed(() => `0 0 ${this.width} ${this.height}`);

  // computed scales & paths
  path = computed(() => {
    const d = this.data;
    const n = d.length;
    if (!n) return '';
    const W = this.width,
      H = this.height,
      P = this.padding;

    const min = Math.min(...d);
    const max = Math.max(...d);
    const pad = (max - min) * 0.1 || 1; // avoid zero-range
    const yMin = min - pad,
      yMax = max + pad;

    const xStep = (W - P * 2) / Math.max(n - 1, 1);
    const yScale = (v: number) => {
      const t = (v - yMin) / (yMax - yMin);
      return H - P - t * (H - P * 2);
    };

    const pts = d.map((v, i) => [P + i * xStep, yScale(v)]);
    return 'M ' + pts.map(([x, y]) => `${x} ${y}`).join(' L ');
  });

  area = computed(() => {
    if (!this.fill) return '';
    const d = this.data;
    const n = d.length;
    if (!n) return '';
    const W = this.width,
      H = this.height,
      P = this.padding;

    const min = Math.min(...d);
    const max = Math.max(...d);
    const pad = (max - min) * 0.1 || 1;
    const yMin = min - pad,
      yMax = max + pad;

    const xStep = (W - P * 2) / Math.max(n - 1, 1);
    const yScale = (v: number) => {
      const t = (v - yMin) / (yMax - yMin);
      return H - P - t * (H - P * 2);
    };

    const top = d.map((v, i) => `${P + i * xStep} ${yScale(v)}`).join(' L ');
    // close down to baseline
    return `M ${P} ${H - P} L ${top} L ${P + (n - 1) * xStep} ${H - P} Z`;
  });

  xTicks = computed(() => {
    const lbls = this.labels?.length
      ? this.labels
      : this.data.map((_, i) => String(i + 1));
    const n = lbls.length;
    const W = this.width,
      P = this.padding;
    const xStep = (W - P * 2) / Math.max(n - 1, 1);
    // show up to ~8 ticks
    const stride = Math.ceil(n / 8);
    return lbls.map((t, i) => ({
      x: P + i * xStep,
      t,
      show: i % stride === 0 || i === n - 1,
    }));
  });
}
