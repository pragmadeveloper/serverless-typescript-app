import { Messages } from '../../constants/messages';
import { ServiceUnavailableError } from '../../utils/service-unavailable-error';
import { ValidationError } from '../../utils/validation-error';
import { CreatePostModel } from '../models/create-post.model';
import { PostDescriptionValidationStrategy } from '../validations/strategies/post-description-validation.strategy';
import { PostDocumentTypeAndNumberValidationStrategy } from '../validations/strategies/post-document-type-and-number-validation.strategy';
import { PostTitleValidationStrategy } from '../validations/strategies/post-title-validation.strategy';
import { AndValidationContext } from '../validations/and-validation-context';
import { IpostRepository } from './../../infrastructure/driven/repository/post/post.repository.interface';


export class CreatePostUseCase {
  constructor (private readonly postRespository: IpostRepository) {}

  async invoke (post: CreatePostModel) {
    try {
      const andValidationContext = new AndValidationContext<CreatePostModel>()

      andValidationContext
        .addStrategy(new PostDescriptionValidationStrategy())
        .addStrategy(new PostDocumentTypeAndNumberValidationStrategy())
        .addStrategy(new PostTitleValidationStrategy())

      const isPostValid = andValidationContext.validate(post)

      if (!isPostValid) {
        throw new Error('Must specify required data')
      }

      const newpost = await this.postRespository.createPost(post)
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