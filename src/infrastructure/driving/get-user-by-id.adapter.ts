import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetUserByIdUseCase } from '../../domain/usecases/get-user-by-id.usercase'
import { UserDynamoDBRepository } from '../driven/repository/user/user.dynamodb.repository'

const userRepository = new UserDynamoDBRepository()
const getUserByIdUseCase = new GetUserByIdUseCase(userRepository)

export const getUserByIdHttpAdapter = async (event: APIGatewayProxyEventV2) => {
  try {
    const idNumber = event.queryStringParameters?.identificationNumber;
    const idType = event.queryStringParameters?.identificationType;
    if (!idNumber) {
      throw new Error('User identificationNumber is required');
    }else if (!idType) {
      throw new Error('User identificationType is required');
    }
    const userFound = await getUserByIdUseCase.invoke(idNumber, idType)
    return userFound
  } catch (error: any) {
    console.log(error.message);
    throw new Error(error.message)
  }
}