import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WebFeatureOrders } from './web-feature-orders';

describe('WebFeatureOrders', () => {
  let component: WebFeatureOrders;
  let fixture: ComponentFixture<WebFeatureOrders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebFeatureOrders],
    }).compileComponents();

    fixture = TestBed.createComponent(WebFeatureOrders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
