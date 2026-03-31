export interface MissionAdd {
  missions: [
    {
      title: string;
      description: string;
      image: File | null;
      image_path?:string | null;
      language: number;
    },
  ];
}
