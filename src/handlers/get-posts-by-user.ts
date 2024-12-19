import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { responseMessage } from "../utils/response-message"
import { StatusCodes } from '../constants/status-codes'
import { Messages } from '../constants/messages'
import { getPostsByUserHttpAdapter } from '../infrastructure/driving/get-posts-by-user.adapter'

export const handler = async (event: APIGatewayProxyEventV2) => {
  try {
    const postsFound = await getPostsByUserHttpAdapter(event)
    return responseMessage({
      statusCode: StatusCodes.OPERATION_SUCCESSFUL,
      body: postsFound
    })
  } catch (error: any) {
    if (error.message === Messages.SERVICE_UNAVAILABLE) {
      return responseMessage({
        statusCode: StatusCodes.SERVICE_NOT_AVAILABLE
      })
    }

    return responseMessage({
      statusCode: StatusCodes.UNCONTROLLER_ERROR
    })
  }
}
