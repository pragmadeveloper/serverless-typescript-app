import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetAllPosts } from '../../domain/usecases/get-all-posts.usercase'
import { PostDynamoDBRepository } from '../driven/repository/post/post.dynamo.repository'

const postRepository = new PostDynamoDBRepository()
const getAllPostUseCase = new GetAllPosts(postRepository)

export const getAllPostHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
    const postsFound = await getAllPostUseCase.invoke()
    return postsFound
  } catch (error: any) {
    throw new Error(error.message)
  }
}