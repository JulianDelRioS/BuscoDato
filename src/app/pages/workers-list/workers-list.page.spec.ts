import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkersListPage } from './workers-list.page';

describe('WorkersListPage', () => {
  let component: WorkersListPage;
  let fixture: ComponentFixture<WorkersListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WorkersListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
