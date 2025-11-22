import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PackageEditor } from './package-editor';

describe('PackageEditor', () => {
  let component: PackageEditor;
  let fixture: ComponentFixture<PackageEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(PackageEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
