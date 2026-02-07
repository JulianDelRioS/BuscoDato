import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Paso4Page } from './paso4.page';

describe('Paso4Page', () => {
  let component: Paso4Page;
  let fixture: ComponentFixture<Paso4Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Paso4Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
