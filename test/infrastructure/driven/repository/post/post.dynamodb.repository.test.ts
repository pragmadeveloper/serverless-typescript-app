import { Messages } from '../../../../../src/constants/messages';
import { PostDynamoDBRepository } from '../../../../../src/infrastructure/driven/repository/post/post.dynamo.repository'
import { dynamoClient } from '../../../../../src/utils/dynamodb-client'
import { postsMock } from '../../../../mocks/post.model.mock';

jest.mock("../../../../../src/utils/dynamodb-client")

describe('PostDynamoDBRepository', () => {
  
  it('Should return posts', async () => {
    (dynamoClient.send as jest.Mock).mockResolvedValueOnce({Items: postsMock});
    const postMemoryRepository = new PostDynamoDBRepository()
    const postsFound = await postMemoryRepository.getPostsByUser(postsMock[0].documentTypeAndNumber)
    expect(postsFound[0].documentTypeAndNumber).toStrictEqual(postsMock[0].documentTypeAndNumber)
  })

  it('Should return an empty array', async () => {
    (dynamoClient.send as jest.Mock).mockResolvedValueOnce({Items: undefined});
    const postMemoryRepository = new PostDynamoDBRepository()
    const postsFound = await postMemoryRepository.getPostsByUser(postsMock[0].documentTypeAndNumber)
    console.log(postsFound)
    expect(postsFound.length).toStrictEqual(0)
  })

  it('Should return a uncontroller error', async () => {
    (dynamoClient.send as jest.Mock).mockRejectedValue(new Error('Any error'));
    const postMemoryRepository = new PostDynamoDBRepository()
    await expect(postMemoryRepository.getPostsByUser(postsMock[0].documentTypeAndNumber)).rejects
    .toThrow(Messages.SERVICE_UNAVAILABLE)
  })
})