import { IpostRepository } from "../../infrastructure/driven/repository/post/post.repository.interface"

export class GetPostsByUser {

    constructor (private readonly postRespository: IpostRepository) {}

        async invoke (userId: string) {
            try {
                const posts = await this.postRespository.getPostsByUser(userId)
                return posts
            } catch (error: any) {
                throw new Error(error.message)
            }
        }
}
