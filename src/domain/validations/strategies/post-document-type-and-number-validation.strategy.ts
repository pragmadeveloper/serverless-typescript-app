import { CreatePostModel } from "../../models/create-post.model";
import { ValidationStrategy } from "../validation-strategy"

export class PostDocumentTypeAndNumberValidationStrategy implements ValidationStrategy<CreatePostModel> {
  validate(candidate: CreatePostModel): boolean {
    const documentType = candidate.documentTypeAndNumber.split('-')[0]
    const documentNumber = candidate.documentTypeAndNumber.split('-')[1]
    const haveDocument = typeof candidate.documentTypeAndNumber !== 'undefined'
    const haveValidDocument = (documentType === 'DPI' || documentType === 'PP')
    const haveDPIaValidLenght = documentType === 'DPI' && documentNumber.length !== 8

    return haveDocument && haveValidDocument && !(haveDPIaValidLenght)
  }
}