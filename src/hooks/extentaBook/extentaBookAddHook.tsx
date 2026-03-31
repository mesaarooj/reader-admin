
import { getCourseByUniversity, removeCredential } from "@/services";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { useState } from "react";

const ExtentaBookAddHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);
  const [totalPageNumber, setTotalPageNumber] = useState<number | null>(null);
  const [onFileUpload] = useState<File | null>(null);
  const [uniSelectedOption, setUniSelectedOption] = useState<
    FilterDropdownOption | null
  >(null);
  const [courseSelectedOption, setCourseSelectedOption] = useState<
    FilterDropdownOption | null
  >(null);
  const [semesterSelectedOption, setSemesterSelectedOption] = useState<
    FilterDropdownOption | null
  >(null);
  const [extentaSelectedOption, setExtentaSelectedOption] = useState<
    FilterDropdownOption | null
  >(null);

  const getCourses = async (value: string): Promise<FilterDropdownOption[]> => {
    try {
      if (value.length < 3 || uniSelectedOption == null) {
        return [];
      }

      const result = await getCourseByUniversity(Number(uniSelectedOption?.value), value);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions = resData.map((item: any) => ({
          value: item.id,
          label: item.name,
        }));
        return newOptions;
      } else {
        console.error(response.message);
        return [];
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception on author load: " + error);
      // Handle login errors
      return [];
    }
  };

  return {
    isLoading,
    setIsLoading,
    uploadedFile,
    setUploadedFile,
    coverUrl,
    setCoverUrl,
    title,
    setTitle,
    totalPageNumber,
    setTotalPageNumber,
    onFileUpload,
    uniSelectedOption,
    setUniSelectedOption,
    courseSelectedOption,
    setCourseSelectedOption,
    semesterSelectedOption,
    setSemesterSelectedOption,
    extentaSelectedOption,
    setExtentaSelectedOption,
    getCourses
  };
};

export default ExtentaBookAddHook;
