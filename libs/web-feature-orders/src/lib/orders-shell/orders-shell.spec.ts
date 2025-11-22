import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrdersShell } from './orders-shell';

describe('OrdersShell', () => {
  let component: OrdersShell;
  let fixture: ComponentFixture<OrdersShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersShell],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersShell);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
