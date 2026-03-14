import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuscComponent } from './susc.component';

describe('SuscComponent', () => {
  let component: SuscComponent;
  let fixture: ComponentFixture<SuscComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuscComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuscComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
