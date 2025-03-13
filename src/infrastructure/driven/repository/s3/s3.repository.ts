import { S3 } from 'aws-sdk';
import { S3RepositoryInterface } from './s3.repository.interface';
let converter = require('json-2-csv');
import { Worker, isMainThread } from 'worker_threads';

export class S3Repository implements S3RepositoryInterface {
  private readonly s3: S3;

  constructor() { this.s3 = new S3() }

  async uploadCsv(data: any[], bucketName: string): Promise<void> {

    if (isMainThread) {

        return new Promise((resolve, reject) => {
          const worker = new Worker(__filename, {workerData: { data, bucketName }});
    
          worker.on('message', (message) => {
            console.log(message);
            resolve(message); // Resolver la promesa con el mensaje del worker
          });
    
          worker.on('error', (error) => {
            console.error('Error en el worker desde main:', error);
            reject(error); // Rechazar la promesa con el error del worker
          });
    
          worker.on('exit', (code) => {
            console.log(`Worker finalizado con código ${code}`);
          });
        });
      } else {
        const {parentPort  } = require('worker_threads');

        try {
          // 1. Convertir los posts a CSV
          const csv = converter.json2csv(data);
    
          // 2. Subir el CSV a S3
          await this.s3.putObject({
            Bucket: bucketName,
            Key: 'posts.csv',
            Body: csv,
            ContentType: 'text/csv'
          }).promise();
    
          parentPort.postMessage('CSV generado y subido a S3 correctamente');
        } catch (error) {
          parentPort.postMessage('Error al generar o subir el CSV');
          console.error('Error en el worker:', error);
        }
      }
  }
}