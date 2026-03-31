
import { getMission } from '@/services';
import { removeCredential } from '@/services/authServices';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import commonHook from './commonHook';
import { MissionAdd } from '@/types/interfaces/mission/missionAdd';
import { Mission } from '@/types/interfaces/mission/mission';

const initialValues: MissionAdd = {
    missions: [
      {
        title: "",
        description: "",
        image: null,
        language: 0,
      },
    ],
  };
  
const MissionEditHook = (uniqueKey:string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [missions, setMissions] = useState<MissionAdd>(initialValues);
  const {activeLang,getActiveLanguageList}=commonHook();
  const router = useRouter();

  const fetchMissions = async () => {
    setIsLoading(true);
    try {
      const result = await getMission(uniqueKey);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
    if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
    }

    if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        const data=resData.missions.map((mission:Mission) => ({
            title: mission.title,
            description: mission.description,
            image: mission.image ? new File([mission.image], mission.image) : null,
            image_path: mission.image_path,
            language: mission.language.id || 0,
        }));
        setMissions({ missions: data }); // Wrap formattedRes inside an array
        return;
    } else {
        toast.error(resData.message);
        return;
    }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:mission load:',error);
      toast.success("Exception:mission load:" + error);
      // Handle login errors
    }
  };

  useEffect(() => {
   fetchMissions();
   getActiveLanguageList(setIsLoading);
  }, []);

  return { isLoading,setIsLoading,missions,activeLang,initialValues}
}

export default MissionEditHook