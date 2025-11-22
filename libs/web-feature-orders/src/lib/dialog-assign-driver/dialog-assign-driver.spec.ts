import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogAssignDriver } from './dialog-assign-driver';

describe('DialogAssignDriver', () => {
  let component: DialogAssignDriver;
  let fixture: ComponentFixture<DialogAssignDriver>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogAssignDriver],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogAssignDriver);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
