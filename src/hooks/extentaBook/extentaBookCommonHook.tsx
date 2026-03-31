  import { removeCredential } from "@/services/authServices";
  import { getCourseList } from "@/services/courseService";
  import { getExtentaList } from "@/services/extentaService";
  import { getSemesterList } from "@/services/semesterService";
  import { getUniversityList } from "@/services/universityService";
  import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
  
  const ExtentaBookCommonHook = () => {
  
    const getUniversities = async (
      value: string,
    ): Promise<FilterDropdownOption[]> => {
      try {
        if (value.length < 3) {
          return [];
        }
        const result = await getUniversityList(value);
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
          console.error("response.message==", response.message);
          return [];
        }
  
        // Handle successful login response
      } catch (error) {
        console.error("Exception on universities load: " + error);
        return [];
        // Handle login errors
      }
    };
  
    const getCourses = async (value: string): Promise<FilterDropdownOption[]> => {
      try {
        if (value.length < 3) {
          return [];
        }
        const result = await getCourseList(value);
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
        console.error("Exception on course load: " + error);
        // Handle login errors
        return [];
      }
    };
  
    const getSemesters = async (
      value: string,
    ): Promise<FilterDropdownOption[]> => {
      try {
        if (value.length < 3) {
          return [];
        }
        const result = await getSemesterList(value);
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
        console.error("Exception on semester load: " + error);
        return [];
      }
    };
  
    const getExtentas = async (
      value: string,
    ): Promise<FilterDropdownOption[]> => {
      try {
        if (value.length < 3) {
          return [];
        }
        const result = await getExtentaList(value);
        const response = await result.json();
        console.log("response extentas==", response);
        const resData = response.data;
  
        // check if the user is not authorized
        if (response.statusCode == 401) {
          removeCredential();
          return [];
        }
  
        if (result.status == 200 || result.status == 201) {
          const newOptions = resData.map((item: any) => ({
            value: item.id,
            label: item.title,
          }));
          return newOptions;
        } else {
          console.error(response.message);
          return [];
        }
  
        // Handle successful login response
      } catch (error) {
        console.error("Exception on extenta load: " + error);
        return [];
      }
    };
  

    return {
      getUniversities,
      getCourses,
      getSemesters,
      getExtentas,
    };
  };
  
  export default ExtentaBookCommonHook;
  