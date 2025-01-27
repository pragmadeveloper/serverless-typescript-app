import { Messages } from '../../../src/constants/messages'
import { PostDynamoDBRepository } from '../../../src/infrastructure/driven/repository/post/post.dynamo.repository'
import { GetAllPostsUseCase } from '../../../src/domain/usecases/get-all-posts.usercase'
import { postsMock } from '../../mocks/post.model.mock'

describe('GetAllPostsUseCase', () => {
  let postRepository: PostDynamoDBRepository

  beforeEach(() => {postRepository = new PostDynamoDBRepository()})

  it('Should return all posts', async () => {
    jest.spyOn(postRepository, 'getAllPosts').mockResolvedValue(postsMock)
    const getAllPostUseCase = new GetAllPostsUseCase(postRepository)
    const usersFound = await getAllPostUseCase.invoke()
    expect(usersFound).toStrictEqual(postsMock)
  })

  it('Should throw an service unavailable error when repository throws an uavailable error', async () => {
    jest.spyOn(postRepository, 'getAllPosts').mockRejectedValue(new Error(Messages.SERVICE_UNAVAILABLE))
    const getAllPostUseCase = new GetAllPostsUseCase(postRepository)
    await expect(getAllPostUseCase.invoke()).rejects.toThrow(Messages.SERVICE_UNAVAILABLE)
  })

  it('Should throw a uncontroller error when repository throws any error', async () => {
    jest.spyOn(postRepository, 'getAllPosts').mockRejectedValue(new Error('Any error'))
    const getAllPostUseCase = new GetAllPostsUseCase(postRepository)
    await expect(getAllPostUseCase.invoke()).rejects.toThrow(Messages.UNCONTROLLER_ERROR)
  })
})