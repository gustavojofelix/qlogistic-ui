import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogPackageEditor } from './dialog-package-editor';

describe('DialogPackageEditor', () => {
  let component: DialogPackageEditor;
  let fixture: ComponentFixture<DialogPackageEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogPackageEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogPackageEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
