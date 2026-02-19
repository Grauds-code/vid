import { Component, input, signal } from '@angular/core';
import { FieldTree, form, FormField } from '@angular/forms/signals';
import { UserModel } from './juser_model';
import { ErrorValidator } from '../error-validator/error-validator';
import { Address } from '../address/address';

@Component({
  selector: 'app-juser',
  imports: [FormField, ErrorValidator],
  templateUrl: './juser.html',
  styleUrl: './juser.css',
})
export class Juser {
  userFromMainPage = input.required<FieldTree<UserModel>>();

  addChild() {
    this.userFromMainPage()
      .children()
      .value.update((u) => [...u, { childName: '', childAge: 0 }]);
  }

  removeChild(i: number) {
    this.userFromMainPage()
      .children()
      .value.update((u) => u.filter((_, index) => index !== i));
  }

  submitForm() {
    console.log(this.userFromMainPage());
  }
}
