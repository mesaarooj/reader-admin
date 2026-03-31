import * as Yup from "yup"; // Import Yup for validation logic
export const authorSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  status: Yup.boolean(),
});

export type AuthorSchemaType = Yup.InferType<typeof authorSchema>;
