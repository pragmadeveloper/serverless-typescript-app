import { PostModel } from "../../../../domain/models/post.model";


export interface IpostRepository {
    createPost(post:PostModel): Promise<PostModel>
    getPostsByUser(userId: string): Promise<PostModel[]>
}