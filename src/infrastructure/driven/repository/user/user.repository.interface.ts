import { UserModel } from "../../../../domain/models/user.model";

export interface IUserRepository {
  getAllUsers(): Promise<UserModel[]>
  getUserById(idNumber: string,idType: string): Promise<UserModel>
}