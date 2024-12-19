import { ScanCommand } from "@aws-sdk/lib-dynamodb"
import { Messages } from "../../../../constants/messages"
import { UserModel } from "../../../../domain/models/user.model"
import { dynamoClient } from "../../../../utils/dynamodb-client"
import { IUserRepository } from "./user.repository.interface"
import { QueryCommand } from "@aws-sdk/client-dynamodb"

export class UserDynamoDBRepository implements IUserRepository {
  
  async getAllUsers(): Promise<UserModel[]> {
    try {
      const usersFound = await dynamoClient.send(
        new ScanCommand({
          TableName: "users-dynamo-table",
        })
      );

      if (!usersFound.Items) {
        return [];
      }
      const users = usersFound.Items;
      return users as unknown as UserModel[];
    } catch (error) {
      console.log("getAllUsers error: ", error);
      throw new Error(Messages.SERVICE_UNAVAILABLE);
    }
  }

  async getUserById(identificationNumber: string, identificationType:string): Promise<UserModel> {
    try {
      const params = {
        TableName: 'users-dynamo-table',
        KeyConditionExpression: '#documentNumber = :documentNumber and #documentType = :documentType',
        ExpressionAttributeNames: {'#documentNumber': 'documentNumber','#documentType': 'documentType'},
        ExpressionAttributeValues: {':documentNumber': { S: identificationNumber },':documentType': { S: identificationType }}
      }
      const data = await dynamoClient.send(new QueryCommand(params));

      if (data.Items && data.Items.length > 0) {
          return data.Items[0] as unknown as UserModel;
      } else {
          return {} as UserModel;
      }
      
    } catch (error) {
      console.log("getUserById error: ", error);
      throw new Error(Messages.SERVICE_UNAVAILABLE);
    }
  }
}