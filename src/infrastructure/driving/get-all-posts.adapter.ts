import { APIGatewayProxyEventV2 } from 'aws-lambda'
import { GetAllPostsUseCase } from '../../domain/usecases/get-all-posts.usercase'
import { PostDynamoDBRepository } from '../driven/repository/post/post.dynamo.repository'
import {cache} from "../../../cache.config";



const postRepository = new PostDynamoDBRepository()
const getAllPostUseCase = new GetAllPostsUseCase(postRepository)

export const getAllPostsHttpAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {

    // 1. Intenta obtener los posts de la caché
    const cachedPosts = cache.get('posts');
     // 2. Si hay posts en la caché, los devuelve
    if (cachedPosts) {
      console.log("Posts obtenidos desde la caché");
      return cachedPosts;
    }

     // 3. Si no hay posts en la caché, consulta la base de datos
    const postsFound = await getAllPostUseCase.invoke()

    // 4. Guarda los posts en la caché
    cache.set("posts", postsFound);
    console.log("Posts obtenidos desde la base de datos y guardados en caché");

    // 5. Devuelve los posts (y stringify para la respuesta HTTP)
    return postsFound

  } catch (error: any) {
    throw new Error(error.message)
  }
}