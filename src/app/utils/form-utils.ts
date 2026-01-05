import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";

async function sleep() {
  return new Promise( resolve => {
    setTimeout(() => {
      resolve(true)
    }, 2500)
  })
}


export class FormUtlis {
  // Expresiones regulares
  static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';

  static getTextError(errors: ValidationErrors) {
    for(const key of Object.keys(errors)){
      switch (key) {
        case 'required':
          return 'Este campo es requerido'

        case 'minlength':
          return `Minimo de ${errors['minlength'].requiredLength} caracteres`

        case 'min':
          return `Valor minimo de ${errors['min'].min}`

        case 'email':
          return `El valor ingresado no es un correo electronico`

        case 'emailTaken':
          return `El correo elecronico ya esta siendo usado por otro usuario`

        case 'noStider':
          return `No se puede usuar el username de strider en la app`

        case 'pattern':
          if(errors['pattern'].requiredPattern === FormUtlis.emailPattern){
            return 'El valor inngresado no luce como un correo electronico'
          }

          return 'Error de patron contra expresion regular'

        default:
          return `Error de validacion no controlado ${key}`
      }
    }

    return null
  }

  static isValidField(form: FormGroup, fieldName: string): boolean | null {
    return (
      !!form.controls[fieldName].errors &&
      form.controls[fieldName].touched)
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null {
    if(!form.controls[fieldName]) return null

    const errors = form.controls[fieldName].errors ?? {}

    return FormUtlis.getTextError(errors)
  }

  static getFieldErrorInArray(formArray: FormArray, index: number): string | null {
    if(formArray.controls.length === 0) return null

    const errors = formArray.controls[index].errors ?? {}

    return FormUtlis.getTextError(errors)
  }

  static isValidFieldInArray(formArray: FormArray, index: number) {
    return (
      formArray.controls[index].errors && formArray.controls[index].touched
    )
  }

  static isFieldOneEqualFieldTwo(field1: string, field2: string) {
    return (formGroup: AbstractControl) => {
      const field1Value = formGroup.get(field1)?.value
      const field2Value = formGroup.get(field2)?.value

      return field1Value === field2Value ? null : {passwordsNotEqual: true}
    }
  }

  static async chackingServerResponse(control: AbstractControl): Promise<ValidationErrors | null> {
    await sleep() // 2 segundos y medio
    const formValue = control.value


    if(formValue === 'hola@mundo.com') {
      return {
        emailTaken: true
      }
    }

    return null
  }

  static notStrider(control: AbstractControl): ValidationErrors | null {
    const value = control.value

    return value === 'strider' ? {noStider: true} : null
  }
}
