import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalPercuComponent } from './journal-percu.component';

describe('JournalPercuComponent', () => {
  let component: JournalPercuComponent;
  let fixture: ComponentFixture<JournalPercuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalPercuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(JournalPercuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
