import { CreatePostModel } from "../../models/create-post.model";
import { ValidationStrategy } from "../validation-strategy"

export class PostDocumentTypeAndNumberValidationStrategy implements ValidationStrategy<CreatePostModel> {
  validate(candidate: CreatePostModel): boolean {
    return typeof candidate.documentTypeAndNumber !== 'undefined'
  }
}