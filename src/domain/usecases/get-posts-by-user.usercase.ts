import { Messages } from "../../constants/messages"
import { IpostRepository } from "../../infrastructure/driven/repository/post/post.repository.interface"

export class GetPostsByUser {

    constructor (private readonly postRespository: IpostRepository) {}

        async invoke (userId: string) {
            try {
                const posts = await this.postRespository.getPostsByUser(userId)
                return posts
            } catch (error: any) {
                if (error.message === Messages.SERVICE_UNAVAILABLE) {
                    throw new Error(Messages.SERVICE_UNAVAILABLE)
                }
        
                throw new Error(Messages.UNCONTROLLER_ERROR)
            }
        }
}
