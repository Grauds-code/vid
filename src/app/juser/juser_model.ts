import { signal, WritableSignal } from '@angular/core';
import { minLength, pattern, required, SchemaPathTree, validateHttp } from '@angular/forms/signals';
import { min } from 'rxjs';

export interface UserModel {
  id?: number;
  userName: string;
  email: string;
  children: ChildrenModel[];
}

export interface ChildrenModel {
  id?: number;
  childName: string;
  childAge: number;
}

export function createEmptyUser(): WritableSignal<UserModel> {
  return signal<UserModel>({
    userName: '',
    email: '',
    children: [{ childName: '', childAge: 0 }],
  });
}

export function validateUser(s: SchemaPathTree<UserModel>) {
  required(s.userName, { message: 'User name is required' });
  required(s.email, { message: 'Email is required' });
  minLength(s.userName, 3, { message: 'User name must be at least 3 characters' });
  pattern(s.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: 'Email must be valid' });

  validateHttp(s.email, {
    request: ({ value }) => {
      const trimEmail = value().trim();
      return `http://localhost:8088/api/v1/check/${trimEmail}`;
    },
    onSuccess: (response) => {
      if (response) {
        console.log('Email already exists' + response);
        return {
          kind: 'emailExists',
          message: 'Email already exists',
        };
      }
      console.log('Email is valid' + response);
      return undefined;
    },
    onError: (err) => ({
      kind: 'serverError',
      message: 'Server error occured while validating email',
    }),
  });
}
