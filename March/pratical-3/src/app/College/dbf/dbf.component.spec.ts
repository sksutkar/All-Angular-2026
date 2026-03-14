import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DbfComponent } from './dbf.component';

describe('DbfComponent', () => {
  let component: DbfComponent;
  let fixture: ComponentFixture<DbfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DbfComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DbfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
