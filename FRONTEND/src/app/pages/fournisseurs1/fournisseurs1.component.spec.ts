import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fournisseurs1Component } from './fournisseurs1.component';

describe('Fournisseurs1Component', () => {
  let component: Fournisseurs1Component;
  let fixture: ComponentFixture<Fournisseurs1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Fournisseurs1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fournisseurs1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
