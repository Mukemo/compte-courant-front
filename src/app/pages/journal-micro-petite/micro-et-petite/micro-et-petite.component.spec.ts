import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MicroEtPetiteComponent } from './micro-et-petite.component';

describe('MicroEtPetiteComponent', () => {
  let component: MicroEtPetiteComponent;
  let fixture: ComponentFixture<MicroEtPetiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MicroEtPetiteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MicroEtPetiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
