import * as Yup from 'yup'; // Import Yup for validation logic
export const emailSchema=Yup.object({
  email:Yup.string().email().required('Email is required')
})

export type EmailSchemaType=Yup.InferType<typeof emailSchema>;
