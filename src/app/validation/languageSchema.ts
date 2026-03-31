import * as Yup from 'yup'; // Import Yup for validation logic
export const languageSchema=Yup.object({
  name:Yup.string().required('Name is required'),
  code:Yup.string().required('Code is required'),
  status:Yup.boolean().required('Status is required')
})

export type LanguageSchemaType=Yup.InferType<typeof languageSchema>;
