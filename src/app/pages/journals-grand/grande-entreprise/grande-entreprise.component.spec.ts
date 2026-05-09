import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrandeEntrepriseComponent } from './grande-entreprise.component';

describe('GrandeEntrepriseComponent', () => {
  let component: GrandeEntrepriseComponent;
  let fixture: ComponentFixture<GrandeEntrepriseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrandeEntrepriseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GrandeEntrepriseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
