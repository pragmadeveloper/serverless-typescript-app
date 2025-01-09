import { Messages } from '../../../src/constants/messages'
import { UserDynamoDBRepository } from '../../../src/infrastructure/driven/repository/user/user.dynamodb.repository'
import { GetUserByIdUseCase } from '../../../src/domain/usecases/get-user-by-id.usercase'
import { usersMock } from '../../mocks/user.model.mock'
import { ValidationError } from '../../../src/utils/validation-error'

describe('GetUserByIdUseCase', () => {
    
    let userRepository: UserDynamoDBRepository

    beforeEach(() => { userRepository = new UserDynamoDBRepository() })

    it('Should return a valid user', async () => {
        jest.spyOn(userRepository, 'getUserById').mockResolvedValue(usersMock[0])
        const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)
        const userFound = await getUserByIdUseCase.invoke(usersMock[0].identificationNumber, usersMock[0].identificationType)
        expect(userFound).toStrictEqual(usersMock[0])
    })

    it('Should throw an validation error when no send required idNumber', async () => {
         const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)

         // @ts-ignore
         await expect(getUserByIdUseCase.invoke(undefined, 'test')).rejects.toBeInstanceOf(ValidationError)
    })

    it('Should throw an validation error when no send required idType', async () => {
        const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)

        // @ts-ignore
        await expect(getUserByIdUseCase.invoke('test', undefined)).rejects.toBeInstanceOf(ValidationError)
   })

    it('Should throw an service unavailable error when repository throws an uavailable error', async () => {
        jest.spyOn(userRepository, 'getUserById').mockRejectedValue(new Error(Messages.SERVICE_UNAVAILABLE))
        const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)
        await expect(getUserByIdUseCase.invoke(usersMock[0].identificationNumber, usersMock[0].identificationType)).rejects.toThrow(Messages.SERVICE_UNAVAILABLE)
    })

    it('Should throw a uncontroller error when repository throws any error', async () => {
        jest.spyOn(userRepository, 'getUserById').mockRejectedValue(new Error('Any error'))
        const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)
        await expect(getUserByIdUseCase.invoke(usersMock[0].identificationNumber, usersMock[0].identificationType)).rejects.toThrow(Messages.UNCONTROLLER_ERROR)
    })

})
