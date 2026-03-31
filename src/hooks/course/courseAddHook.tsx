import { storeUniversity,universitiesWithPagination } from "@/services";
import { removeCredential } from "@/services/authServices";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { useState } from "react";
import toast from "react-hot-toast";

const CourseAddHook = () => {
  const [uniLoader, setUniLoader] = useState(false);

  const createUniversity=async (value:string):Promise<FilterDropdownOption> => {
    setUniLoader(true);
    try {
      const result = await storeUniversity({name:value,status:true});
      const response = await result.json();
      const resData = response.data;
      if (result.status == 200 || result.status == 201) {
        const newOption = { label: resData?.name, value: resData?.id };
        toast.success(response.message);
        setUniLoader(false);
        return newOption;
      } else {
        toast.error(response.message);
        setUniLoader(false);
        return {} as FilterDropdownOption;
      }
    } catch (error) {
      console.error("Exception:Category create:", error);
      toast.success("Exception:Category create: " + error);
      setUniLoader(false);
      return {} as FilterDropdownOption;
    }
  }

  const getUniversities = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await universitiesWithPagination(0,10,'&query='+value);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
        return newOptions;
      } else {
        console.error(response.message);
        return [];
      }

    } catch (error) {
      console.error("Exception:Categories load:", error);
      return [];
    }
  };

  
  return {
    uniLoader,
    createUniversity,
    getUniversities
  };
};

export default CourseAddHook;
