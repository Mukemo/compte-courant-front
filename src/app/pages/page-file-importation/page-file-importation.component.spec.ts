import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageFileImportationComponent } from './page-file-importation.component';

describe('PageFileImportationComponent', () => {
  let component: PageFileImportationComponent;
  let fixture: ComponentFixture<PageFileImportationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageFileImportationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PageFileImportationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
