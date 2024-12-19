import { Messages } from '../../../src/constants/messages'
import { PostDynamoDBRepository } from '../../../src/infrastructure/driven/repository/post/post.dynamo.repository'
import { postsMock } from '../../mocks/post.model.mock'
import { CreatePostUseCase } from '../../../src/domain/usecases/create-post.usercase'
import { ValidationError } from '../../../src/utils/validation-error'

describe('CreatePostUseCase', () => {
   let postRepository: PostDynamoDBRepository

   beforeEach(() => { postRepository = new PostDynamoDBRepository() })

   it('Should create a new post', async () => {
      jest.spyOn(postRepository, 'createPost').mockResolvedValue(postsMock[0])
      const createPostUseCase = new CreatePostUseCase(postRepository)
      const newPost = await createPostUseCase.invoke(postsMock[0])
      expect(newPost).toStrictEqual(postsMock[0])
   })

   it('Should throw an validation error when no send required data', async () => {
      jest.spyOn(postRepository, 'createPost').mockResolvedValue(postsMock[0])
      const createPostUseCase = new CreatePostUseCase(postRepository)

      // @ts-ignore
      await expect(createPostUseCase.invoke({
         description: 'test',
         documentTypeAndNumber: 'test'
      })).rejects.toBeInstanceOf(ValidationError)
   })

   it('Should throw an service unavailable error when repository throws an uavailable error', async () => {
      jest.spyOn(postRepository, 'createPost').mockRejectedValue(new Error(Messages.SERVICE_UNAVAILABLE))
      const createPostUseCase = new CreatePostUseCase(postRepository)
      await expect(createPostUseCase.invoke(postsMock[0])).rejects.toThrow(Messages.SERVICE_UNAVAILABLE)
   })

   it('Should throw a uncontroller error when repository throws any error', async () => {
      jest.spyOn(postRepository, 'createPost').mockRejectedValue(new Error('Any error'))
      const createPostUseCase = new CreatePostUseCase(postRepository)
      await expect(createPostUseCase.invoke(postsMock[0])).rejects.toThrow(Messages.UNCONTROLLER_ERROR)
   })
})