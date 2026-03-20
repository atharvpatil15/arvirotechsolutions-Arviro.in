import { type SchemaTypeDefinition } from 'sanity'
import { projectType } from './projectType'
import { contactSubmissionType } from './contactSubmissionType'
import { testimonialType } from './testimonialType'
import { siteSettingsType } from './siteSettingsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, contactSubmissionType, testimonialType, siteSettingsType],
}