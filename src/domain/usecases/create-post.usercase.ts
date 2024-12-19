import { PostModel } from '../models/post.model';
import { IpostRepository } from './../../infrastructure/driven/repository/post/post.repository.interface';


export class CreatePostUseCase {
  constructor (private readonly postRespository: IpostRepository) {}

  async invoke (post: PostModel) {
    try {
      const newpost = await this.postRespository.createPost(post)
      return newpost
    } catch (error: any) {
      throw new Error(error.message)
    }
  }
}