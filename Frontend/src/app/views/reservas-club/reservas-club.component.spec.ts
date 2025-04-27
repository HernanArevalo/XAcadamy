import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservasClubComponent } from './reservas-club.component';

describe('ReservasClubComponent', () => {
  let component: ReservasClubComponent;
  let fixture: ComponentFixture<ReservasClubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservasClubComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservasClubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
