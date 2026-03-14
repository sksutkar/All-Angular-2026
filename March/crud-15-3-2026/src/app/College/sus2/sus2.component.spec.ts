import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sus2Component } from './sus2.component';

describe('Sus2Component', () => {
  let component: Sus2Component;
  let fixture: ComponentFixture<Sus2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Sus2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sus2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
