import * as Yup from 'yup'; // Import Yup for validation logic
export const emailTemplateSchema=Yup.object({
  entries: Yup.array().of(
    Yup.object({
      name: Yup.string().required('Name is required'),
      slug: Yup.string().required('Slug is required'),
      subject: Yup.string().required('Subject is required'),
      content: Yup.string().required('Content is required'),
      languageId: Yup.number(),
    })
  )
  .required('You must provide at least one email template')
  .min(1, 'At least one value is required')
})

export type EmailTemplateSchemaType=Yup.InferType<typeof emailTemplateSchema>;
