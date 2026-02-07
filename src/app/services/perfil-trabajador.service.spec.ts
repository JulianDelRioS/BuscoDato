import { TestBed } from '@angular/core/testing';

import { PerfilTrabajadorService } from './perfil-trabajador.service';

describe('PerfilTrabajadorService', () => {
  let service: PerfilTrabajadorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PerfilTrabajadorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
