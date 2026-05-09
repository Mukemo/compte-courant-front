import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalPercevoirComponent } from './journal-percevoir.component';

describe('JournalPercevoirComponent', () => {
  let component: JournalPercevoirComponent;
  let fixture: ComponentFixture<JournalPercevoirComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalPercevoirComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(JournalPercevoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
