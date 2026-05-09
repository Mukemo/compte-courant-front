import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoyenEntrepriseComponent } from './moyen-entreprise.component';

describe('MoyenEntrepriseComponent', () => {
  let component: MoyenEntrepriseComponent;
  let fixture: ComponentFixture<MoyenEntrepriseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoyenEntrepriseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoyenEntrepriseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
