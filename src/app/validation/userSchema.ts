import * as Yup from 'yup'; // Import Yup for validation logic
export const userSchema=Yup.object({
  name:Yup.string().required("Name is required"),
  email:Yup.string().email().required('Email is required'),
  password:Yup.string().required("Password is required").min(8,"Password must be at least 8 charatcers").max(24,"Password must be at most 24 charatcers"),
  password_confirmation:Yup.string().required('Confirm password is required').min(8,"Confirm password must be at least 8 charatcers").max(24,"Confirm password must be at most 24 charatcers").oneOf([Yup.ref("password")],"Confirm password not matched")
})

export type UserSchemaType=Yup.InferType<typeof userSchema>;
