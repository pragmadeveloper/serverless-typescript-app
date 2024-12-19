import { Messages } from "../../../../constants/messages"
import { PostModel } from "../../../../domain/models/post.model"
import { IpostRepository } from "./post.repository.interface"


export class PostMemoryRepository implements IpostRepository {

  async createPost(): Promise<PostModel> {
    try {
      return {
        documentTypeAndNumber: 'DNI 2893930383',
        postIdentification: 'Post 1',
        title: 'Post 1',
        description: 'Content of post 1',
        createAt: Date.now().toString() 
      }
    } catch (error) {
        throw new Error(Messages.SERVICE_UNAVAILABLE)
        }
    }

  async getPostsByUser(): Promise<PostModel[]> {
    try {
      return [
        {
          documentTypeAndNumber: 'DNI 2893930383',
          postIdentification: 'Post 1',
          title: 'Post 1',
          description: 'Content of post 1',
          createAt: Date.now().toString() 
        }
      ]
    } catch (error) {
        throw new Error(Messages.SERVICE_UNAVAILABLE)
        }
    }


  }

