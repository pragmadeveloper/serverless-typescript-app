import { Messages } from "../../constants/messages"
import { IpostRepository } from "../../infrastructure/driven/repository/post/post.repository.interface"
import { ServiceUnavailableError } from "../../utils/service-unavailable-error"


export class GetAllPosts {

    constructor(private readonly postRespository: IpostRepository) { }

    async invoke() {
        try {
            const posts = await this.postRespository.GetAllPosts()
            return posts
        } catch (error: any) {

            if (error.message === Messages.SERVICE_UNAVAILABLE) {
                throw new ServiceUnavailableError(Messages.SERVICE_UNAVAILABLE)
            }

            throw new Error(Messages.UNCONTROLLER_ERROR)
        }
    }
}
