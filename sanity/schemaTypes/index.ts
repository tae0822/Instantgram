import { type SchemaTypeDefinition } from 'sanity'
import {postType} from './post.js'
import {userType} from './user.js'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postType, userType],
}
