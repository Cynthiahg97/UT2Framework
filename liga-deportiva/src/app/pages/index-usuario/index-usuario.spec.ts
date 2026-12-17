import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexUsuario } from './index-usuario';

describe('IndexUsuario', () => {
  let component: IndexUsuario;
  let fixture: ComponentFixture<IndexUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexUsuario],
    }).compileComponents();

    fixture = TestBed.createComponent(IndexUsuario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
