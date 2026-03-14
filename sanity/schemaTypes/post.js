import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
        title: 'Author',
        name: 'author',
        type: 'reference',
        to: [{type: 'user'}],
    }),
    defineField({
        title: 'Photo',
        name: 'photo',
        type: 'image',
        options:{
            hotspot: true,
        }
    }),
    defineField({
      title: 'Likes',
      name: 'likes',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'user'}],
        },
      ],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      title: 'Comments',
      name: 'comments',
      type: 'array',
      of: [
        {
          title: 'Comment',
          name: 'comment',
          type: 'object',
          fields: [
            {
              title: 'Author',
              name: 'author',
              type: 'reference',
              to: [{type: 'user'}],
            },
            {
              title: 'Comment',
              name: 'comment',
              type: 'string',
            },
          ],
        },
      ],
    })
  ],
  preview:{
    select:{
        title:'comments.0.comment',
        authorUserame:'author.username',
        authorName:'author.name',
        media:'photo'
    },
    prepare(selection){
        const {title,authorName,authorUserame,media} = selection
        return{
            title: title,
            subtitle: `by ${authorName}(${authorUserame})`,
            media

        }
    }

  }
})