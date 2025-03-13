export class GenerateCsvAndUploadUseCase {
    constructor(private readonly postRepository: any, private readonly s3Repository: any) {}
  
    async invoke(bucketName: string) {
      const posts = await this.postRepository.getAllPosts();
      await this.s3Repository.uploadCsv(posts, bucketName);
    }
  }