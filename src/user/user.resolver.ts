import { Resolver, Query } from '@nestjs/graphql';
import { User } from './user.model';

@Resolver(() => User)
export class UserResolver {

  @Query(() => User, { name: 'getUser' })
  async getUser(): Promise<User> {
    return {
      id: '1',
      username: 'jane.doe',
      age: 28,
    };
  }
  
}