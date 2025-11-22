import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogConfirmDelete } from './dialog-confirm-delete';

describe('DialogConfirmDelete', () => {
  let component: DialogConfirmDelete;
  let fixture: ComponentFixture<DialogConfirmDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogConfirmDelete],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogConfirmDelete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
