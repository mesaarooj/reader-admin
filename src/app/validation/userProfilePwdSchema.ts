import * as Yup from 'yup'; // Import Yup for validation logic
export const userProfilePwdSchema=Yup.object({
  oldPassword:Yup.string().required('Old password is required'),
  newPassword:Yup.string().required('New password is required').min(8,"Password must be at least 8 charatcers").max(24,"Password must be at most 24 charatcers"),
  confirmPassword:Yup.string().required('Confirm password is required').min(8,"Confirm password must be at least 8 charatcers").max(24,"Confirm password must be at most 24 charatcers").oneOf([Yup.ref("newPassword")],"Confirm password not matched")
})

export type UserProfilePwdSchemaType=Yup.InferType<typeof userProfilePwdSchema>;
