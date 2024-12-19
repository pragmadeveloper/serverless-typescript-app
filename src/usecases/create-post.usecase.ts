import { Messages } from '../constants/messages'
import { PostModel } from '../domain/models/post.model'
import { IpostRepository } from '../infrastructure/driven/repository/post/post.repository.interface'

export class CreatePostUseCase {
  constructor (private readonly postRepository: IpostRepository) {}

  async invoke (post: PostModel): Promise<PostModel> {
    try {
      const newPost = await this.postRepository.createPost(post)
      return newPost
    } catch (error: any) {
      if (error.message === Messages.SERVICE_UNAVAILABLE) {
        throw new Error(Messages.SERVICE_UNAVAILABLE)
      }

      throw new Error(Messages.UNCONTROLLER_ERROR)
    }
  }
}