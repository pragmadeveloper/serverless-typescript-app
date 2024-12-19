import { Messages } from '../../constants/messages';
import { PostModel } from '../models/post.model';
import { IpostRepository } from './../../infrastructure/driven/repository/post/post.repository.interface';


export class CreatePostUseCase {
  constructor (private readonly postRespository: IpostRepository) {}

  async invoke (post: PostModel) {
    try {
      const newpost = await this.postRespository.createPost(post)
      return newpost
    } catch (error: any) {
      if (error.message === Messages.SERVICE_UNAVAILABLE) {
        throw new Error(Messages.SERVICE_UNAVAILABLE)
      }

      throw new Error(Messages.UNCONTROLLER_ERROR)
    }
  }
}