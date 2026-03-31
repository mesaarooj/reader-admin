
import {useEffect, useState } from 'react';
import commonHook from './commonHook';
  
const MissionAddHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {activeLang,getActiveLanguageList}=commonHook();

  useEffect(() => {
   getActiveLanguageList(setIsLoading);
  }, []);

  return { isLoading,setIsLoading,activeLang}
}

export default MissionAddHook