export interface S3RepositoryInterface {
    uploadCsv(data: any[], bucketName: string): Promise<void>;
  }