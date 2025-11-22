import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  GoogleMapsModule,
  MapInfoWindow,
  MapMarker,
} from '@angular/google-maps';

export type LatLng = { lat: number; lng: number };

export interface PackageJourney {
  id: string;
  start: LatLng;
  end: LatLng;
  path?: LatLng[];
}

@Component({
  selector: 'lib-map-view',
  standalone: true,
  imports: [CommonModule, GoogleMapsModule],
  templateUrl: './map-view.html',
  styleUrls: ['./map-view.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapView implements AfterViewInit {
  @Input({ required: true }) packageId!: string;
  @Input({ required: true }) journeys: PackageJourney[] = [];

  @ViewChild(MapInfoWindow) infoWin!: MapInfoWindow;

  // Expose google namespace to the template (for SymbolPath, MapTypeId, etc.)
  public readonly google = google;

  center: google.maps.LatLngLiteral = { lat: -25.9655, lng: 32.5832 };
  zoom = 13;
  mapTypeId: google.maps.MapTypeId = google.maps.MapTypeId.ROADMAP;

  // styles/colors for different polyline legs
  colors = ['#4b6afd', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  infoContent = '';

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngAfterViewInit(): void {
    // When you wire real data, you can optionally fit bounds here.
  }

  openInfo(marker: MapMarker, text: string) {
    this.infoContent = text;
    this.infoWin.open(marker);
  }

  isFirstJourney(i: number) {
    return i === 0;
  }
  isLastJourney(i: number) {
    return i === this.journeys.length - 1;
  }
}
