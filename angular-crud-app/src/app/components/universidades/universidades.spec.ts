import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Universidades } from './universidades';

describe('Universidades', () => {
  let component: Universidades;
  let fixture: ComponentFixture<Universidades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Universidades],
    }).compileComponents();

    fixture = TestBed.createComponent(Universidades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
