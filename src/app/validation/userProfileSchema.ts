import * as Yup from 'yup'; // Import Yup for validation logic
export const userProfileSchema=Yup.object({
  name:Yup.string().required("Name is required"),
  email:Yup.string().email().required('Email is required')
})

export type UserProfileSchemaType=Yup.InferType<typeof userProfileSchema>;
