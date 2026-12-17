import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexCapitan } from './index-capitan';

describe('IndexCapitan', () => {
  let component: IndexCapitan;
  let fixture: ComponentFixture<IndexCapitan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexCapitan],
    }).compileComponents();

    fixture = TestBed.createComponent(IndexCapitan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
