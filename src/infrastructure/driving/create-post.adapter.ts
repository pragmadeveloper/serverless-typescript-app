import { APIGatewayProxyEventV2 } from "aws-lambda";
import { PostDynamoDBRepository } from "../driven/repository/post/post.dynamo.repository";
import { CreatePostUseCase } from "../../domain/usecases/create-post.usercase";
import { PostModel } from "../../domain/models/post.model";


const postRespository = new PostDynamoDBRepository()
const postCreateUseCase= new CreatePostUseCase(postRespository)

export const createPostHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  let post: PostModel
    try{
      if (!_event.body) {
        throw new Error("Request body is missing");
      }
      post = JSON.parse(_event.body)
      const postCreated = await postCreateUseCase.invoke(post)
      return postCreated
    }catch(error: any){
        console.log('create post error: ', error);
        throw new Error(error.message)
    }
}