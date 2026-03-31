import * as Yup from "yup"; // Import Yup for validation logic
export const examSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  code: Yup.string().required("Code is required"),
  status: Yup.boolean(),
});

export type ExamSchemaType = Yup.InferType<typeof examSchema>;
