import * as Yup from "yup";
export const missionSchema = Yup.object({
  missions: Yup.array()
    .of(
      Yup.object().shape({
        title: Yup.string().required("Title is required"),
        image: Yup.mixed().nullable(),
        description: Yup.string().required("Description is required")
      }),
    )
    .required("You must provide at least one mission")
    .min(1, "At least one value is required"),
});

export type MissionSchemaType = Yup.InferType<typeof missionSchema>;
