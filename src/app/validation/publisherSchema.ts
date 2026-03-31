import * as Yup from "yup"; // Import Yup for validation logic
export const publisherSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  status: Yup.boolean(),
});

export type PublisherSchemaType = Yup.InferType<typeof publisherSchema>;
