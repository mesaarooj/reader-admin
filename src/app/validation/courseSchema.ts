import * as Yup from "yup"; // Import Yup for validation logic
export const courseSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  courseCode: Yup.string().required("Course code is required"),
  universityIds: Yup.array()
  .of(Yup.number())
  .min(1, "At least one university is required")
  .required("University is required"),
  status: Yup.boolean(),
});

export type CourseSchemaType = Yup.InferType<typeof courseSchema>;
