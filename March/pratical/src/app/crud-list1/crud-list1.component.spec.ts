import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudList1Component } from './crud-list1.component';

describe('CrudList1Component', () => {
  let component: CrudList1Component;
  let fixture: ComponentFixture<CrudList1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CrudList1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudList1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
