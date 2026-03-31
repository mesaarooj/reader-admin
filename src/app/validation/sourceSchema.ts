import * as Yup from "yup"; // Import Yup for validation logic
export const sourceSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  status: Yup.boolean(),
});

export type SourceSchemaType = Yup.InferType<typeof sourceSchema>;
