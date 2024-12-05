import AWS from 'aws-sdk'
import { ScanCommand } from "@aws-sdk/client-dynamodb"
import { Messages } from "../../../../constants/messages"
import { UserModel } from "../../../../domain/models/user.model"
import { dynamoClient } from "../../../../utils/dynamodb-client"
import { IUserRepository } from "./user.repository.interface"
import { AttributeMap } from 'aws-sdk/clients/dynamodb'

export class UserDynamoDBRepository implements IUserRepository {
  async getAllUsers(): Promise<UserModel[]> {
    try {
      const usersFound = await dynamoClient.send(new ScanCommand({
        TableName: 'users-dynamo-table'
      }))

      if (!usersFound.Items) {
        return []
      }

      const users = usersFound.Items as unknown as AttributeMap

      const usersConverted = AWS.DynamoDB.Converter.unmarshall(users)

      return usersConverted as unknown as UserModel[]
    } catch (error) {
      console.log('getAllUsers error: ', error)
      throw new Error(Messages.SERVICE_UNAVAILABLE)
    }
  }
}