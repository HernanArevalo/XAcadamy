import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuegosDisponiblesComponent } from './juegos-disponibles.component';

describe('JuegosDisponiblesComponent', () => {
  let component: JuegosDisponiblesComponent;
  let fixture: ComponentFixture<JuegosDisponiblesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegosDisponiblesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuegosDisponiblesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
