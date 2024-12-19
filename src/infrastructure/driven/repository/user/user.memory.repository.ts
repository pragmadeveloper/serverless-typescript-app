import { Messages } from "../../../../constants/messages";
import { UserModel } from "../../../../domain/models/user.model";
import { IUserRepository } from "./user.repository.interface";

export class UserMemoryRepository implements IUserRepository {
  
  async getAllUsers(): Promise<UserModel[]> {
    try {
      const user= [
        {
          name: 'Josué',
          lastname: 'Medina',
          age: 23,
          identificationType: 'DNI',
          identificationNumber: '2893930383'
        }
      ]
      return user;
    } catch (error) {
      throw new Error(Messages.SERVICE_UNAVAILABLE)
    }
  }

  async getUserById(): Promise<UserModel> {
    try {
      const user = {
        name: 'Josué',
        lastname: 'Medina',
        age: 23,
        identificationType: 'DNI',
        identificationNumber: '2893930383'
      };
      return user;
    } catch (error) {
      throw new Error(Messages.SERVICE_UNAVAILABLE);
    }
  }
}