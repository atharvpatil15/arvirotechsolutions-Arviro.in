import { defineType, defineField } from 'sanity';
import { CogIcon } from '@sanity/icons';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      initialValue: 'Arviro',
      hidden: true,
    }),
    defineField({
      name: 'stats',
      title: 'Company Stats',
      type: 'object',
      fields: [
        defineField({
          name: 'yearsExperience',
          title: 'Years of Experience (e.g. 20+)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'projectsDelivered',
          title: 'Projects Delivered (e.g. 100+)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'globalClients',
          title: 'Global Clients (e.g. 15+)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'clientRetention',
          title: 'Client Retention (e.g. 99%)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
  ],
});
