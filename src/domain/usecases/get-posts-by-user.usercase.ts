import { Messages } from "../../constants/messages"
import { IpostRepository } from "../../infrastructure/driven/repository/post/post.repository.interface"
import { ServiceUnavailableError } from "../../utils/service-unavailable-error"
import { ValidationError } from "../../utils/validation-error"
import { AndValidationContext } from "../validations/and-validation-context"
import { IdNumberValidationStrategy } from "../validations/strategies/id-number-validation.strategy"

export class GetPostsByUser {

	constructor(private readonly postRespository: IpostRepository) { }

	async invoke(userId: string) {
		try {
			const andValidationContext = new AndValidationContext<string>()

			andValidationContext.addStrategy(new IdNumberValidationStrategy())
			
			const isValid = andValidationContext.validate(userId)

			if (!isValid) {
				throw new Error('Must specify userId')
			}

			const posts = await this.postRespository.getPostsByUser(userId)
			return posts
		} catch (error: any) {
			if (error.message === 'Must specify userId') {
				throw new ValidationError(error.message)
			}

			if (error.message === Messages.SERVICE_UNAVAILABLE) {
				throw new ServiceUnavailableError(Messages.SERVICE_UNAVAILABLE)
			}

			throw new Error(Messages.UNCONTROLLER_ERROR)
		}
	}
}
