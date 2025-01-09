import { PostDynamoDBRepository } from '../../../src/infrastructure/driven/repository/post/post.dynamo.repository'
import { postsMock } from '../../mocks/post.model.mock'
import { GetPostsByUser } from '../../../src/domain/usecases/get-posts-by-user.usercase'

describe('GetPostsUseCase', () => {
  let postRepository: PostDynamoDBRepository
  beforeEach(() => { postRepository = new PostDynamoDBRepository() })

    it('Should return all posts ', async () => {
      jest.spyOn(postRepository, 'getPostsByUser').mockResolvedValue(postsMock)
      const getPosByUsertUseCase = new GetPostsByUser(postRepository)
      const newPost = await getPosByUsertUseCase.invoke(postsMock[0].documentTypeAndNumber)
      expect(newPost).toStrictEqual(postsMock)
    })
})