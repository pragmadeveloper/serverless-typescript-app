import {PutItemCommand, QueryCommand } from "@aws-sdk/client-dynamodb";
import { Messages } from "../../../../constants/messages";
import { PostModel } from "../../../../domain/models/post.model";
import { dynamoClient } from "../../../../utils/dynamodb-client";
import { IpostRepository } from "./post.repository.interface";
import { v4 as uuidv4 } from 'uuid';

export class PostDynamoDBRepository implements IpostRepository {

    async createPost(post:PostModel): Promise<PostModel> {
      try{
        const postUuid  = uuidv4();
        const params = {
            TableName: 'posts-dynamo-table',
            Item: {
                documentTypeAndNumber: { S: post.documentTypeAndNumber },
                postIdentification: { S:postUuid},
                title: { S: post.title },
                description: { S: post.description },
                createAt: { S: Date.now().toString() }
            }
        };
        await dynamoClient.send(new PutItemCommand(params));
        const newPost = {data: params.Item};
        return newPost as unknown as PostModel;
      }catch(error){
        console.log("create post error: ", error);
        throw new Error(Messages.SERVICE_UNAVAILABLE);
      }
    }

    async getPostsByUser(documentTypeAndNumber: string): Promise<PostModel[]> {
      try{
        const params = {
          TableName: 'posts-dynamo-table',
          KeyConditionExpression: '#documentTypeAndNumber = :documentTypeAndNumber',
          ExpressionAttributeNames: {'#documentTypeAndNumber': 'documentTypeAndNumber'},
          ExpressionAttributeValues: {':documentTypeAndNumber': { S: documentTypeAndNumber }}
      };
        const Items  = await dynamoClient.send(new QueryCommand(params));
        if (
          !Items.Items
        ) {
          return [];
        }
        return Items.Items as unknown as PostModel[];
      }catch(error){
        console.log("get posts error: ", error);
        throw new Error(Messages.SERVICE_UNAVAILABLE);
      }
    }
}