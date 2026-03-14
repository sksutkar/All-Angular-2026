import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dbf2Component } from './dbf2.component';

describe('Dbf2Component', () => {
  let component: Dbf2Component;
  let fixture: ComponentFixture<Dbf2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Dbf2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dbf2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
