import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DriverSelect } from './driver-select';

describe('DriverSelect', () => {
  let component: DriverSelect;
  let fixture: ComponentFixture<DriverSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(DriverSelect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
