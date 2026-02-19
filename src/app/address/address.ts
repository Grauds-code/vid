import { Component, input, WritableSignal } from '@angular/core';
import { AddressModel } from './address_model';
import { FieldTree, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-address',
  imports: [FormField],
  templateUrl: './address.html',
  styleUrl: './address.css',
})
export class Address {
  addressFromMainPage = input.required<FieldTree<AddressModel>>();
}
