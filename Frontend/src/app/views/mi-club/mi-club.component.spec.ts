import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiClubComponent } from './mi-club.component';

describe('MiClubComponent', () => {
  let component: MiClubComponent;
  let fixture: ComponentFixture<MiClubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiClubComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiClubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
