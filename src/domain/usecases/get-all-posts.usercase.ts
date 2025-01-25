import { Messages } from '../../constants/messages'
import { IpostRepository } from '../../infrastructure/driven/repository/post/post.repository.interface'
import { ServiceUnavailableError } from '../../utils/service-unavailable-error'

export class GetAllPostsUseCase {
  constructor (private readonly postRepository: IpostRepository) {}

  async invoke () {
    try {
      const postsFound = await this.postRepository.getAllPosts()
      return postsFound
    } catch (error: any) {
      if (error.message === Messages.SERVICE_UNAVAILABLE) {
        throw new ServiceUnavailableError(Messages.SERVICE_UNAVAILABLE)
      }

      throw new Error(Messages.UNCONTROLLER_ERROR)
    }
  }
}