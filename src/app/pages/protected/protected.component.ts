import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-protected',
  templateUrl: './protected.component.html',
  styles: [`
    .error {
      color: red;
    }
  `]
})
export class ProtectedComponent {

  isFormCompleted: boolean = false;

  formPostal: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    subject: new FormControl('', [Validators.required])
  });


  sendData() {
    if (this.formPostal.valid) {
      this.isFormCompleted = true
      console.log(this.formPostal.value);
    }
  }

}
