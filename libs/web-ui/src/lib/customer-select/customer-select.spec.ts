import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerSelect } from './customer-select';

describe('CustomerSelect', () => {
  let component: CustomerSelect;
  let fixture: ComponentFixture<CustomerSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerSelect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
