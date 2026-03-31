import * as Yup from 'yup'; // Import Yup for validation logic
export const universitySchema=Yup.object({
  name:Yup.string().required('Name is required'),
  status:Yup.boolean().required('Status is required')
})

export type UniversitySchemaType=Yup.InferType<typeof universitySchema>;
