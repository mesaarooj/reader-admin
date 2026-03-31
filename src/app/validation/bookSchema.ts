import * as Yup from "yup"; // Import Yup for validation logic
export const bookSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  file: Yup.mixed()
    .required("A file is required")
    .nullable(),
  thumbnail: Yup.mixed()
    .required("A thumbnail is required")
    .nullable(),
  isbn: Yup.string(),
  publishedDate: Yup.string().required("Published Date is required"),
  authorIds: Yup.array()
    .of(Yup.number())
    .min(1, "At least one author is required")
    .required("Author is required"),
  publisherIds: Yup.array().of(Yup.number())
  .min(1, "At least one publisher is required")
  .required("Publisher is required"),
  categoryIds: Yup.array().of(Yup.number())
  .min(1, "At least one category is required")
  .required("Category is required"),
  fileType: Yup.string(),
  price: Yup.number().required("Price is required"),
  list_price: Yup.string().nullable().notRequired(),
  digital_price: Yup.string().nullable().notRequired(),
  margin: Yup.string().nullable().notRequired(),
  margin_percent: Yup.string().nullable().notRequired(),
  currency: Yup.string().required("Currency is required"),
  pages: Yup.number().required("Pages is required"),
  imprint: Yup.string(),
  status: Yup.boolean(),
});

export type BookSchemaType = Yup.InferType<typeof bookSchema>;
