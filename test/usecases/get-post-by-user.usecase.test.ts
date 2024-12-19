import { Messages } from '../../src/constants/messages'
import { PostMemoryRepository } from '../../src/infrastructure/driven/repository/post/post.memory.repository'
import { GetPostsByUser } from '../../src/usecases/get-posts-by-user.usecase'
import { postsMock } from '../mocks/post.model.mock'

describe('GetPostsByUserUseCase', () => {
     let postRepository: PostMemoryRepository
     
     beforeEach(() => {postRepository = new PostMemoryRepository()})

    it('Should return a posts by user', async () => {
       jest.spyOn(postRepository, 'getPostsByUser').mockResolvedValue(postsMock)
       const getPosByUsertUseCase = new GetPostsByUser(postRepository)
       const newPost = await getPosByUsertUseCase.invoke(postsMock[0].documentTypeAndNumber)
       expect(newPost).toStrictEqual(postsMock)
    })

    it('Should throw an service unavailable error when repository throws an uavailable error', async () => {
     jest.spyOn(postRepository, 'getPostsByUser').mockRejectedValue(new Error(Messages.SERVICE_UNAVAILABLE))
     const getPosByUsertUseCase = new GetPostsByUser(postRepository)
     await expect(getPosByUsertUseCase.invoke(postsMock[0].documentTypeAndNumber)).rejects.toThrow(Messages.SERVICE_UNAVAILABLE)
    })

  it('Should throw a uncontroller error when repository throws any error', async () => {
    jest.spyOn(postRepository, 'getPostsByUser').mockRejectedValue(new Error('Any error'))
    const getPosByUsertUseCase = new GetPostsByUser(postRepository)
    await expect(getPosByUsertUseCase.invoke(postsMock[0].documentTypeAndNumber)).rejects.toThrow(Messages.UNCONTROLLER_ERROR)
  })
})