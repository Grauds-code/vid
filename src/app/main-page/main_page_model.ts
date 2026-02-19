import { AddressModel } from '../address/address_model';
import { UserModel } from '../juser/juser_model';

export interface MainPageModel {
  jusers: UserModel;
  jaddresses: AddressModel;
}
