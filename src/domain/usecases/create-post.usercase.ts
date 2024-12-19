import { Messages } from '../../constants/messages';
import { ServiceUnavailableError } from '../../utils/service-unavailable-error';
import { ValidationError } from '../../utils/validation-error';
import { PostModel } from '../models/post.model';
import { IpostRepository } from './../../infrastructure/driven/repository/post/post.repository.interface';


export class CreatePostUseCase {
  constructor (private readonly postRespository: IpostRepository) {}

  async invoke ({
    documentTypeAndNumber,
    title,
    description
  }: {
    documentTypeAndNumber: string
    title: string
    description: string
  }) {
    try {
      if (
        !title ||
        !documentTypeAndNumber ||
        !description
      ) {
        throw new Error('Must specify required data')
      }

      const newpost = await this.postRespository.createPost({
        documentTypeAndNumber,
        title,
        description
      })
      return newpost
    } catch (error: any) {
      if (error.message === 'Must specify required data') {
        throw new ValidationError(error.message)
      }

      if (error.message === Messages.SERVICE_UNAVAILABLE) {
        throw new ServiceUnavailableError(Messages.SERVICE_UNAVAILABLE)
      }

      throw new Error(Messages.UNCONTROLLER_ERROR)
    }
  }
}