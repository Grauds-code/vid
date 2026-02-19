import { Component, input } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FieldState } from '@angular/forms/signals';

@Component({
  selector: 'app-error-validator',
  imports: [NgStyle],
  templateUrl: './error-validator.html',
  styleUrl: './error-validator.css',
})
export class ErrorValidator {
  errorFromComponent = input.required<FieldState<any, string>>();
}
