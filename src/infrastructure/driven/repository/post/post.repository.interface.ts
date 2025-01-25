import { PostModel } from "../../../../domain/models/post.model";


export interface IpostRepository {
    createPost({
        documentTypeAndNumber,
        title,
        description
      }: {
        documentTypeAndNumber: string
        title: string
        description: string
      }): Promise<PostModel>
    getAllPosts(): Promise<PostModel[]>
    getPostsByUser(userId: string): Promise<PostModel[]>
}