import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetAllPostsUseCase } from '../../domain/usecases/get-all-posts.usercase'
import { PostDynamoDBRepository } from '../driven/repository/post/post.dynamo.repository'

const postRepository = new PostDynamoDBRepository()
const getAllPostUseCase = new GetAllPostsUseCase(postRepository)

export const getAllPostsHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
    const postsFound = await getAllPostUseCase.invoke()
    return postsFound
  } catch (error: any) {
    throw new Error(error.message)
  }
}