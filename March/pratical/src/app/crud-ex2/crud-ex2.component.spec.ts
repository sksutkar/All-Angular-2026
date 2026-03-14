import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudEx2Component } from './crud-ex2.component';

describe('CrudEx2Component', () => {
  let component: CrudEx2Component;
  let fixture: ComponentFixture<CrudEx2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CrudEx2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudEx2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
