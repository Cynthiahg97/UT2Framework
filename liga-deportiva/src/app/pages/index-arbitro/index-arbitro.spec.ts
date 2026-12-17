import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexArbitro } from './index-arbitro';

describe('IndexArbitro', () => {
  let component: IndexArbitro;
  let fixture: ComponentFixture<IndexArbitro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexArbitro],
    }).compileComponents();

    fixture = TestBed.createComponent(IndexArbitro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
