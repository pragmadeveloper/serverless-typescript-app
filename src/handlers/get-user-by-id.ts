import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { responseMessage } from "../utils/response-message"
import { StatusCodes } from '../constants/status-codes'
import { Messages } from '../constants/messages'
import { getUserByIdHttpAdapter } from '../infrastructure/driving/get-user-by-id.adapter'

export const handler = async (event: APIGatewayProxyEventV2) => {
  try {
    const userFound = await getUserByIdHttpAdapter(event)
    return responseMessage({
      statusCode: StatusCodes.OPERATION_SUCCESSFUL,
      body: userFound
    })
  } catch (error: any) {
    if (error.message === Messages.SERVICE_UNAVAILABLE) {
      return responseMessage({
        statusCode: StatusCodes.SERVICE_NOT_AVAILABLE
      })
    }
    return responseMessage({
      statusCode: StatusCodes.UNCONTROLLER_ERROR,
      body: {
        message: error.message
      }
    })
  }
}
