import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function contrasenasCoincidenValidator(contrasenaKey: string, confirmarKey: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const contrasena = formGroup.get(contrasenaKey);
    const confirmar = formGroup.get(confirmarKey);

    if (!contrasena || !confirmar) return null;

    // Si las contraseñas no coinciden, agregamos el error SOLO en 'confirmarContrasena'
    if (contrasena.value !== confirmar.value) {
      confirmar.setErrors({ contrasenasNoCoinciden: true });
    } else {
      // Si coinciden, eliminamos el error (para evitar que se quede pegado)
      confirmar.setErrors(null);
    }

    return null; // No asignamos error al FormGroup, solo al campo
  };
}
