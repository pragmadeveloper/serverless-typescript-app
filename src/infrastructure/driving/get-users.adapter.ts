import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetUsersUseCase } from '../../domain/usecases/get-users.usecase'
import { UserDynamoDBRepository } from '../driven/repository/user/user.dynamodb.repository'

const userRepository = new UserDynamoDBRepository()
const getUsersUseCase = new GetUsersUseCase(userRepository)

export const getUsersHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
    const usersFound = await getUsersUseCase.invoke()

    return usersFound
  } catch (error: any) {
    throw new Error(error.message)
  }
}