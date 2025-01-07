import { Messages } from '../../constants/messages'
import { IUserRepository } from '../../infrastructure/driven/repository/user/user.repository.interface'
import { ServiceUnavailableError } from '../../utils/service-unavailable-error'
import { ValidationError } from '../../utils/validation-error'
import { AndValidationContext } from '../validations/and-validation-context'
import { UserIdValidationStrategy } from '../validations/strategies/user-id-validation.strategy'

export class GetUserByIdUseCase {
  constructor (private readonly userRepository: IUserRepository) {}

  async invoke (idNumber: string,idType: string) {
    try {
      
       const andValidationContext = new AndValidationContext()

           andValidationContext.addStrategy(new UserIdValidationStrategy())

           const isDataValid = andValidationContext.validate(idNumber)

           if (!isDataValid) {
             throw new Error('Must specify required data')
           }

      const userFound = await this.userRepository.getUserById(idNumber, idType)
      return userFound
    } catch (error: any) {

            if (error.message === 'Must specify required data') {
              throw new ValidationError(error.message)
            }
      if (error.message === Messages.SERVICE_UNAVAILABLE) {
        throw new ServiceUnavailableError(Messages.SERVICE_UNAVAILABLE)
      }

      throw new Error(Messages.UNCONTROLLER_ERROR)
    }
  }
}