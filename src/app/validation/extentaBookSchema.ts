import * as Yup from "yup"; // Import Yup for validation logic
export const extentaBookSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  file: Yup.mixed().required("A file is required").nullable(),
  thumbnail: Yup.mixed().required("A thumbnail is required").nullable(),
  isbn: Yup.string(),
  year: Yup.string().required("Year is required"),
  description: Yup.string(),
  code: Yup.string(),
  reference: Yup.string(),
  extenta: Yup.number().required("Extenta is required"),
  university: Yup.number().required("University is required"),
  course: Yup.number().required("Course is required"),
  semester: Yup.number().required("Semester is required"),
  status: Yup.boolean(),
});

export type ExtentaBookSchemaType = Yup.InferType<typeof extentaBookSchema>;
