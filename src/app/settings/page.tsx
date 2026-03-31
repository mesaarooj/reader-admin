"use client"
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useContext, useEffect, useState } from "react";
import UserContext from "@/context/UserContext";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { UserSchemaType, userSchema } from "../validation/userSchema";
import { updateUser } from "@/services";
import toast from "react-hot-toast";
import ContentLoader from "@/components/ContentLoader";
import Loader from "@/components/common/Loader";
import { User } from "@/types/interfaces/user/user";
import InputField from "@/components/FormElements/InputField/InputField";
import { UserProfilePwdSchemaType, userProfilePwdSchema } from "../validation/userProfilePwdSchema";
import { updateUserPwd } from "@/services/userService";
import { UserProfileSchemaType, userProfileSchema } from "../validation/userProfileSchema";
import { removeCredential } from "@/services/authServices";
import { useRouter } from "next/navigation";

const Settings = () => {
  const [showNPassword,setShowNPassword]=useState(false);
  const [showCPassword,setShowCPassword]=useState(false);
  const [showOPassword,setShowOPassword]=useState(false);
  const context=useContext(UserContext);
  const [userData,setUserData]=useState<User | null>(null);
  const [formReady, setFormReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {setUser}=useContext(UserContext);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },reset,
  } = useForm({
    resolver: yupResolver(userProfileSchema),
    defaultValues:{
      name:userData?.name || '',
      email:userData?.email || '',
    }
  })

  const {
    register:registerPwd,
    handleSubmit:handleSubmitPwd,
    formState: { errors:pwdErrors },
  } = useForm({
    resolver: yupResolver(userProfilePwdSchema),
  })

  // handle form submit data for profile update
  const onSubmit = async (data:UserProfileSchemaType) => {
    setIsLoading(true);
    try {
      console.log('data info update===',data);
      const result = await updateUser(data, userData?.id || 0);
      const response = await result.json();

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        const user=JSON.stringify(response.data);
        // reset user data
        localStorage.removeItem('user');
        localStorage.setItem('user',user);
        setUser(response.data);
        setIsLoading(false);
        toast.success(response.message)
        return;
      } else {
        setIsLoading(false);
        toast.error(response.message);
        return;
      }

    } catch (error) {
      setIsLoading(false);
      console.error("Error submitting form:", error);
      toast.error("Error updating user : "+error);
      // Handle login errors
    }
  };

  // handle form submit data for password update
  const onSubmitPwd = async (data:UserProfilePwdSchemaType) => {
    setIsLoading(true);
    try {
      console.log('data info===',data);
      const result = await updateUserPwd(data, userData?.id || 0);
      const response = await result.json();

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }
      
      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        toast.success(response.message)
        return;
      } else {
        setIsLoading(false);
        toast.error(response.message);
        return;
      }

    } catch (error) {
      setIsLoading(false);
      console.error("Error submitting form:", error);
      toast.error("Error updating user : "+error);
      // Handle login errors
    }
  };

  useEffect(()=>{
    if(context!==null && context?.user!==null){
      setUserData(context?.user);
    }
    console.log('context data=',context?.user);
  },[context])

  useEffect(() => {
    if (userData) {
      reset({
        name: userData.name || '',
        email: userData.email || ''
      });
      setFormReady(true);
    }
  }, [userData, reset]);

  return (
    formReady?<DefaultLayout>
      <div className="mx-auto max-w-270">
        <Breadcrumb pageName="Settings" />

        <div className="grid grid-cols-5 gap-8">
          <div className="col-span-5 xl:col-span-3">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                <h3 className="font-medium text-black dark:text-white">
                  Personal Information
                </h3>
              </div>
              <div className="p-7">

                {/* form start */}
                <form onSubmit={handleSubmit(onSubmit)}>
                 
                  <InputField label='Full name' placeholder='Enter name' isRequired={true} type='text' fieldName='name' register={register} errorVal={errors.name} isFullWidth={true} />
                  <InputField label='Email address' placeholder='Enter email address' isRequired={true} type='email' fieldName='email' register={register} errorVal={errors.email} isFullWidth={true} />

                  <div className="flex justify-end gap-4.5">

                  <div className="flex justify-center items-center">
                  {isLoading && <ContentLoader />}
                </div>
                    
                    <button
                      className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                      type="submit"
                    >
                      Update
                    </button>
                  </div>
                </form>
                {/* end form */}

              </div>
            </div>
          </div>
          <div className="col-span-5 xl:col-span-2">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                <h3 className="font-medium text-black dark:text-white">
                  Reset password
                </h3>
              </div>
              <div className="p-7">
                <form onSubmit={handleSubmitPwd(onSubmitPwd)}>
                <InputField label='Old Password' placeholder='Enter old password' isRequired={true} type='password' fieldName='oldPassword' register={registerPwd} errorVal={pwdErrors.oldPassword} isFullWidth={true} showPassword={showOPassword} setShowPassword={setShowOPassword} isPassword={true} />
                <InputField label='New Password' placeholder='Enter new password' isRequired={true} type='password' fieldName='newPassword' register={registerPwd} errorVal={pwdErrors.newPassword} isFullWidth={true} showPassword={showNPassword} setShowPassword={setShowNPassword} isPassword={true} />
                <InputField label='Confirm Password' placeholder='Re-type password' isRequired={true} type='password' fieldName='confirmPassword' register={registerPwd} errorVal={pwdErrors.confirmPassword} isFullWidth={true} showPassword={showCPassword} setShowPassword={setShowCPassword} isPassword={true} />
                  <div className="flex justify-end gap-4.5">
                   
                    <button
                      className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                      type="submit"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>:
    <Loader />
  );
};

export default Settings;
