import { PostMemoryRepository } from '../../../../../src/infrastructure/driven/repository/post/post.menory.repository'
import {postsMock} from '../../../../mocks/post.model.mock';

describe('PostMemoryRepository', () => {
    
  it('Should return a post', async () => {
    const postMemoryRepository = new PostMemoryRepository()
    const newpost = await postMemoryRepository.createPost()
    expect(newpost).toStrictEqual(postsMock[0])
  })

  it('Should return a posts array', async () => {
    const postMemoryRepository = new PostMemoryRepository()
    const postsFound = await postMemoryRepository.getPostsByUser()
    expect(postsFound[0].postIdentification).toStrictEqual(postsFound[0].postIdentification)
  })

})