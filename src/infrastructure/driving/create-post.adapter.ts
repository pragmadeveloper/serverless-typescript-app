import { APIGatewayProxyEventV2 } from "aws-lambda";
import { PostDynamoDBRepository } from "../driven/repository/post/post.dynamo.repository";
import { CreatePostUseCase } from "../../domain/usecases/create-post.usercase";
import { PostModel } from "../../domain/models/post.model";
import { extractBody } from "../../utils/utils";


const postRespository = new PostDynamoDBRepository()
const postCreateUseCase = new CreatePostUseCase(postRespository)

export const createPostHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
    const {
      documentTypeAndNumber,
      title,
      description
    } = extractBody(_event)

    const postCreated = await postCreateUseCase.invoke({
      documentTypeAndNumber,
      title,
      description
    })
    return postCreated
  } catch (error: any) {
    throw new Error(error.message)
  }
}