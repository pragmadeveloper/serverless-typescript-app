import { APIGatewayProxyEventV2 } from "aws-lambda";
import { GetPostsByUser } from "../../domain/usecases/get-posts-by-user.usercase";
import { PostDynamoDBRepository } from "../driven/repository/post/post.dynamo.repository";
import { extractQueryParameters } from "../../utils/utils";


const postRespository = new PostDynamoDBRepository()
const getPostsUseCase = new GetPostsByUser(postRespository)

export const getPostsByUserHttpAdapter = async (event: APIGatewayProxyEventV2) => {
  try {
    const {
      documentTypeAndNumber
    } = extractQueryParameters(event)
    const posts = await getPostsUseCase.invoke(documentTypeAndNumber!)
    return posts
  } catch (error: any) {
    console.log(error)
    throw new Error(error.message)
  }
}