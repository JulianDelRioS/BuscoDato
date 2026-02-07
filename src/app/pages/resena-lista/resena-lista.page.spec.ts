import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResenaListaPage } from './resena-lista.page';

describe('ResenaListaPage', () => {
  let component: ResenaListaPage;
  let fixture: ComponentFixture<ResenaListaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ResenaListaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
