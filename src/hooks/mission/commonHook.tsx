import { activeLanguageList, removeCredential } from "@/services";
import { Language } from "@/types/interfaces/language/language";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const CommonHook = () => {
  const router = useRouter();
  const [activeLang, setActiveLang] = useState<Language[] | []>([]);

  const getActiveLanguageList = async (setIsLoading:Function) => {
    setIsLoading(true);
    try {
      const result = await activeLanguageList();
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setActiveLang(resData);
        return;
      } else {
        toast.error(response.message);
        return;
      }
    } catch (error) {
      console.error("Exception: language load :", error);
      toast.success("Exception: language load : " + error);
    }
  };

  return { activeLang,getActiveLanguageList};
};

export default CommonHook;
