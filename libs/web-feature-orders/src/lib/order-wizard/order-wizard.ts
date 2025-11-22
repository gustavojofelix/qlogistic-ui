import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // <-- add Router
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

//  import { TopNav } from '../../shared/ui/top-nav/top-nav';
//  import { SideNav } from '../../shared/ui/side-nav/side-nav';

// ⬇️ Import your standalone step components
import { StepOrderDetails } from './step-order-details/step-order-details';
import { StepOrderPackages } from './step-order-packages/step-order-packages';
import { StepOrderJourney } from './step-order-journey/step-order-journey';

@Component({
  selector: 'lib-order-wizard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatStepperModule,
    MatButtonModule,
    MatProgressBarModule,
    // ⬇️ Register the steps here
    StepOrderDetails,
    StepOrderPackages,
    StepOrderJourney,
  ],
  templateUrl: './order-wizard.html',
  styleUrls: ['./order-wizard.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderWizard {
  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private router: Router) {} // <-- add ctor

  orderId = signal<string | null>(null);
  loading = signal<boolean>(false);

  // new: explicit completion flags (linear stepper friendliness)
  detailsDone = signal(false);
  packagesDone = signal(false);

  get hasOrderId() {
    return !!this.orderId();
  }

  async onDetailsDone(dto: unknown) {
    this.loading.set(true);
    try {
      // TODO: create draft order -> set real id
      console.log('Details done', dto);
      this.orderId.set('draft-123'); // temp
      this.detailsDone.set(true); // <-- mark step1 complete
    } finally {
      this.loading.set(false);
    }
  }

  onPackagesDone() {
    console.log('Packages done');
    this.packagesDone.set(true); // <-- mark step2 complete
  }

  onFinish() {
    const id = this.orderId();
    console.log('Wizard finished for order', id);
    // Navigate to /orders/:id (fallback to /orders if id missing)
    this.router.navigate(id ? ['/orders', id] : ['/orders']); // <-- navigate
  }

  cancel() {
    // Adjust to wherever your cancel should land
    this.router.navigate(['/orders']); // <-- simple cancel route
  }
}
