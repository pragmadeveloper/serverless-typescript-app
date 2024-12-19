import { APIGatewayProxyEventV2 } from "aws-lambda";
import { GetPostsByUser } from "../../domain/usecases/get-posts-by-user.usercase";
import { PostDynamoDBRepository } from "../driven/repository/post/post.dynamo.repository";


const postRespository = new PostDynamoDBRepository()
const getPostsUseCase= new GetPostsByUser(postRespository)

export const getPostsByUserHttpAdapter = async (event: APIGatewayProxyEventV2) => {
    
    try {
        const documentTypeAndNumber = event.queryStringParameters?.documentTypeAndNumber;
        if (!documentTypeAndNumber) {
          throw new Error('User identificationNumber is required');
        }
        const posts = await getPostsUseCase.invoke(documentTypeAndNumber)
        return posts
      } catch (error: any) {
        console.log('error: ', error);
        throw new Error(error.message)
      }
}