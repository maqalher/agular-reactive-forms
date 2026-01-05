import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtlis } from '../../../utils/form-utils';

@Component({
  selector: 'app-register-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  fb = inject(FormBuilder)
  formUtils = FormUtlis

  myForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(FormUtlis.namePattern)]],
    email: [
      '',
      [Validators.required, Validators.pattern(FormUtlis.emailPattern)],
      [FormUtlis.chackingServerResponse]
    ],
    username: [
      '',
      [Validators.required, Validators.minLength(6), Validators.pattern(FormUtlis.notOnlySpacesPattern), FormUtlis.notStrider]
    ],
    password: ['', [Validators.required, Validators.minLength(6)]],
    password2: ['', [Validators.required]],
  }, {
    validators: [
      // this.isFieldOneEqualFieldTwo('password','password2')
      FormUtlis.isFieldOneEqualFieldTwo('password','password2')
    ]
  })

  // isFieldOneEqualFieldTwo(field1: string, field2: string) {
  //   return (formGroup: AbstractControl) => {
  //     const field1Value = formGroup.get(field1)?.value
  //     const field2Value = formGroup.get(field2)?.value

  //     return field1Value === field2Value ? null : {passwordsNotEqual: true}
  //   }
  // }

  onSubmit(){
    this.myForm.markAllAsTouched()
  }

}
