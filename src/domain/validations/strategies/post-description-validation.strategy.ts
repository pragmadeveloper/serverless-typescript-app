import { CreatePostModel } from "../../models/create-post.model";
import { ValidationStrategy } from "../validation-strategy"

export class PostDescriptionValidationStrategy implements ValidationStrategy<CreatePostModel> {
  validate(candidate: CreatePostModel): boolean {
    return typeof candidate.description !== 'undefined'
  }
}