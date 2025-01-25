import { PutCommand, QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { Messages } from "../../../../constants/messages";
import { PostModel } from "../../../../domain/models/post.model";
import { dynamoClient } from "../../../../utils/dynamodb-client";
import { IpostRepository } from "./post.repository.interface";
import { v4 as uuidv4 } from 'uuid';

export class PostDynamoDBRepository implements IpostRepository {
  async createPost({
    documentTypeAndNumber,
    title,
    description
  }: {
    documentTypeAndNumber: string
    title: string
    description: string
  }): Promise<PostModel> {
    try {
      const postUuid = uuidv4();
      const params = {
        TableName: 'posts-dynamo-table',
        Item: {
          documentTypeAndNumber,
          postIdentification: postUuid,
          title,
          description,
          createAt: Date.now().toString()
        }
      };
      await dynamoClient.send(new PutCommand(params))

      return {
        documentTypeAndNumber,
        postIdentification: postUuid,
        title,
        description,
        createAt: Date.now().toString()
      };
    } catch (error) {
      console.log("create post error: ", error);
      throw new Error(Messages.SERVICE_UNAVAILABLE);
    }
  }

  async getPostsByUser(documentTypeAndNumber: string): Promise<PostModel[]> {
    try {
      const params = {
        TableName: 'posts-dynamo-table',
        KeyConditionExpression: '#documentTypeAndNumber = :documentTypeAndNumber',
        ExpressionAttributeNames: { '#documentTypeAndNumber': 'documentTypeAndNumber' },
        ExpressionAttributeValues: { ':documentTypeAndNumber': documentTypeAndNumber }
      };
      const Items = await dynamoClient.send(new QueryCommand(params));
      if (
        !Items.Items
      ) {
        return [];
      }
      return Items.Items as unknown as PostModel[];
    } catch (error) {
      console.log("get posts error: ", error);
      throw new Error(Messages.SERVICE_UNAVAILABLE);
    }
  }

    async getAllPosts(): Promise<PostModel[]> {
      try {
        const postsFound = await dynamoClient.send(
          new ScanCommand({
            TableName: "posts-dynamo-table",
          })
        );
  
        if (!postsFound.Items) {
          return [];
        }
        const posts = postsFound.Items;
        return posts as unknown as PostModel[];
      } catch (error) {
        console.log("getAllPosts error: ", error);
        throw new Error(Messages.SERVICE_UNAVAILABLE);
      }
    }
  
}