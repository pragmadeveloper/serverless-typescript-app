import { IUserRepository } from '../../infrastructure/driven/repository/user/user.repository.interface'

export class GetUserByIdUseCase {
  constructor (private readonly userRepository: IUserRepository) {}

  async invoke (idNumber: string,idType: string) {
    try {
      const userFound = await this.userRepository.getUserById(idNumber, idType)
      return userFound
    } catch (error: any) {
      throw new Error(error.message)
    }
  }
}