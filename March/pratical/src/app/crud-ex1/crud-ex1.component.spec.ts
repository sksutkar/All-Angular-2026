import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudEx1Component } from './crud-ex1.component';

describe('CrudEx1Component', () => {
  let component: CrudEx1Component;
  let fixture: ComponentFixture<CrudEx1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CrudEx1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudEx1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
