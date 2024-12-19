import { Messages } from '../../src/constants/messages'
import { UserMemoryRepository } from '../../src/infrastructure/driven/repository/user/user.memory.repository'
import { GetUserByIdUseCase } from '../../src/usecases/get-user-by-id.usecase'
import { usersMock } from '../mocks/user.model.mock'

describe('GetUserByIdUseCase', () => {
    let userRepository: UserMemoryRepository
    
    beforeEach(() => {userRepository = new UserMemoryRepository()})
    
    it('Should return a valid user', async () => {
        jest.spyOn(userRepository, 'getUserById').mockResolvedValue(usersMock[0])
        const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)
        const userFound = await getUserByIdUseCase.invoke(usersMock[0].identificationNumber, usersMock[0].identificationType)
        expect(userFound).toStrictEqual(usersMock[0])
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
