import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponsableCommandesComponent } from './responsable-commandes.component';

describe('ResponsableCommandesComponent', () => {
  let component: ResponsableCommandesComponent;
  let fixture: ComponentFixture<ResponsableCommandesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResponsableCommandesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResponsableCommandesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
