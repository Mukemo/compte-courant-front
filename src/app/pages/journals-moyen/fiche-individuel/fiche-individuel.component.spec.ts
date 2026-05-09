import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FicheIndividuelComponent } from './fiche-individuel.component';

describe('FicheIndividuelComponent', () => {
  let component: FicheIndividuelComponent;
  let fixture: ComponentFixture<FicheIndividuelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicheIndividuelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FicheIndividuelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
