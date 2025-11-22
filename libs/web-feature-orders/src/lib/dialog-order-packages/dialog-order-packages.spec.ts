import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogOrderPackages } from './dialog-order-packages';

describe('DialogOrderPackages', () => {
  let component: DialogOrderPackages;
  let fixture: ComponentFixture<DialogOrderPackages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogOrderPackages],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogOrderPackages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
