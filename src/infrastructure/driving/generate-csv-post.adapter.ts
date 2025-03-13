import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { PostDynamoDBRepository } from '../driven/repository/post/post.dynamo.repository'
import { GenerateCsvAndUploadUseCase } from '../../domain/usecases/generate-csv-post.usecase';
import { S3Repository } from '../driven/repository/s3/s3.repository';



const postRepository = new PostDynamoDBRepository()
const s3Repository = new S3Repository();
const generateCsvAndUploadUseCase = new GenerateCsvAndUploadUseCase(postRepository, s3Repository);

export const generateCsvPostAdapter = async (_event: APIGatewayProxyEventV2) => {
  try {
      const bucketName = 'posts-reports'
      await generateCsvAndUploadUseCase.invoke(bucketName);
    //const postsFound = await getAllPostUseCase.invoke()



  } catch (error) {
    console.error('Error al generar o subir el CSV:', error);
    throw error; // Puedes manejar el error de otra manera si lo prefieres
  }
};