import * as Yup from 'yup'; // Import Yup for validation logic
export const semesterSchema=Yup.object({
  name:Yup.string().required('Name is required'),
  status:Yup.boolean().required('Status is required')
})

export type SemesterSchemaType=Yup.InferType<typeof semesterSchema>;
