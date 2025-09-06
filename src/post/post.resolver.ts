import { Args, Query, Resolver } from '@nestjs/graphql';
import { Post } from './post.model';
import { post } from './post.mock';

@Resolver(()=>Post)
export class PostResolver {
    @Query(()=>[Post])
    async getAllPosts(){
        return post
    }

    @Query(()=>Post)
    async getPostByID(@Args('id') id:string){
        return post.find(post=>post.id===id)
    }
}
