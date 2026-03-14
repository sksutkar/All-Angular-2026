import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sus1Component } from './sus1.component';

describe('Sus1Component', () => {
  let component: Sus1Component;
  let fixture: ComponentFixture<Sus1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Sus1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sus1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
