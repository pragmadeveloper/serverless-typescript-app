import { PostModel } from "../../../../domain/models/post.model";


export interface IpostRepository {
    createPost({documentTypeAndNumber,title,description}: 
      {
        documentTypeAndNumber: string
        title: string
        description: string
      }): Promise<PostModel>
    getPostsByUser(userId: string): Promise<PostModel[]>
    GetAllPosts(): Promise<PostModel[]>
}