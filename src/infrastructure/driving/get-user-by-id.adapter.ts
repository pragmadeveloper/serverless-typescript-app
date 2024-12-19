import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetUserByIdUseCase } from '../../domain/usecases/get-user-by-id.usercase'
import { UserDynamoDBRepository } from '../driven/repository/user/user.dynamodb.repository'
import { extractQueryParameters } from '../../utils/utils'

const userRepository = new UserDynamoDBRepository()
const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)

export const getUserByIdHttpAdapter = async (event: APIGatewayProxyEventV2) => {
  try {
    const {
      identificationNumber,
      identificationType
    } = extractQueryParameters(event)

    const userFound = await getUserByIdUseCase.invoke(
      identificationNumber!,
      identificationType!
    )

    return userFound
  } catch (error: any) {
    console.log(error.message);
    throw new Error(error.message)
  }
}