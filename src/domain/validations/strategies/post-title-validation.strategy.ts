import { CreatePostModel } from "../../models/create-post.model";
import { ValidationStrategy } from "../validation-strategy"

export class PostTitleValidationStrategy implements ValidationStrategy<CreatePostModel> {
  validate(candidate: CreatePostModel): boolean {
    return typeof candidate.title !== 'undefined'
  }
}