import * as Yup from 'yup'; // Import Yup for validation logic
export const userLoginSchema=Yup.object({
  email:Yup.string().email().required('Email is required'),
  password:Yup.string().required('Password is required').min(8,"Password must be at least 8 charatcers").max(24,"Password must be at most 24 charatcers"),
  rememberMe:Yup.boolean()
})

export type UserLoginSchemaType=Yup.InferType<typeof userLoginSchema>;
