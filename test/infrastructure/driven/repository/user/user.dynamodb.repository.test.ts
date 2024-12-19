import { Messages } from '../../../../../src/constants/messages';
import { UserDynamoDBRepository } from '../../../../../src/infrastructure/driven/repository/user/user.dynamodb.repository'
import { dynamoClient } from '../../../../../src/utils/dynamodb-client'
import { usersMock } from '../../../../mocks/user.model.mock';

jest.mock("../../../../../src/utils/dynamodb-client")

describe('UserMemoryRepository', () => {
  
  it('Should return users', async () => {
    (dynamoClient.send as jest.Mock).mockResolvedValueOnce({
      Items: usersMock,
    });

    const userMemoryRepository = new UserDynamoDBRepository()
    const usersFound = await userMemoryRepository.getAllUsers()

    expect(usersFound[0].name).toStrictEqual(usersMock[0].name)
  })

  it('Should return an empty array', async () => {
    (dynamoClient.send as jest.Mock).mockResolvedValueOnce({
      Items: undefined,
    });

    const userMemoryRepository = new UserDynamoDBRepository()
    const usersFound = await userMemoryRepository.getAllUsers()

    expect(usersFound.length).toStrictEqual(0)
  })

  it('Should return a uncontroller error', async () => {
    (dynamoClient.send as jest.Mock).mockRejectedValue(new Error('Any error'));

    const userMemoryRepository = new UserDynamoDBRepository()

    await expect(userMemoryRepository.getAllUsers())
      .rejects
      .toThrow(Messages.SERVICE_UNAVAILABLE)
  })
})