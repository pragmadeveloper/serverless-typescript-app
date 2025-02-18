import { APIGatewayProxyEventV2 } from "aws-lambda";
import { PostDynamoDBRepository } from "../driven/repository/post/post.dynamo.repository";
import { CreatePostUseCase } from "../../domain/usecases/create-post.usercase";
import { extractBody } from "../../utils/utils";
import {cache} from "../../../cache.config";


const postRespository = new PostDynamoDBRepository()
const postCreateUseCase = new CreatePostUseCase(postRespository)

export const createPostHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
    const {documentTypeAndNumber,title,description} = extractBody(_event)
    const data= console.log(cache.get('posts'));
    console.log(data);
    const postCreated = await postCreateUseCase.invoke({documentTypeAndNumber,title,description})
    console.log(data);
    // Invalida la caché *después* de crear el post
    cache.del('posts');
    console.log('Post creado y caché invalidada');
    return postCreated
  } catch (error: any) {
    throw new Error(error.message)
  }
}