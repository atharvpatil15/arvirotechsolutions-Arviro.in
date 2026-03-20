import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Web', value: 'Web'},
          {title: 'iOS', value: 'iOS'},
          {title: 'Android', value: 'Android'},
          {title: 'Desktop', value: 'Desktop'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline (Short Description)',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description (Used for Card)',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'challenge',
      title: 'The Challenge',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'strategy',
      title: 'The Solution / Strategy',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'stats',
      title: 'Key Metrics / Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', type: 'string', title: 'Value (e.g. 50+)' },
            { name: 'label', type: 'string', title: 'Label (e.g. Hours saved)' }
          ]
        }
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'images',
      title: 'Showcase Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live Project URL',
      type: 'url',
      hidden: ({ document }) => document?.category !== 'Web',
      validation: (rule) => rule.custom((url, context) => {
        if (context.document?.category === 'Web' && !url) {
          return 'Live URL is required for Web projects';
        }
        return true;
      }),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'images.0',
    },
    prepare({ title, category, media }) {
      return {
        title,
        subtitle: category,
        media,
      }
    },
  },
})