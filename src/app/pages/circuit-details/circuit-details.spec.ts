import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CircuitDetails } from './circuit-details';

describe('CircuitDetails', () => {
  let component: CircuitDetails;
  let fixture: ComponentFixture<CircuitDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(CircuitDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
