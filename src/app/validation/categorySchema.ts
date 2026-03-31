import * as Yup from "yup"; // Import Yup for validation logic
export const categorySchema = Yup.object({
  name: Yup.string().required("Name is required"),
  status: Yup.boolean(),
  parent_id: Yup.number().nullable(),
});

export type CategorySchemaType = Yup.InferType<typeof categorySchema>;
