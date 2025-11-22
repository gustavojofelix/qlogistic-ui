import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-video-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-feed.html',
  styleUrls: ['./video-feed.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoFeed {
  @Input({ required: true }) packageId!: string;
}
