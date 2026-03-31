'use client'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import React,{useContext, useState} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation'
import Error from "@/components/Alerts/Error";
import { updatePwd } from "@/services";
import toast from "react-hot-toast";
import UserContext from "@/context/UserContext";
import { UserPwdSchemaType, userPwdSchema } from "@/app/validation/userPwdSchema";
import Banner from "@/components/Layouts/Banner";
import EmailField from "@/components/FormElements/InputField/EmailField";
import InputField from "@/components/FormElements/InputField/InputField";


const UpdatePassword= ({params}:{params:{token:string}}) => {
  const [showPassword,setShowPassword]=useState(false);
  const [showCPassword,setCShowPassword]=useState(false);
  const [error,setError]=useState("");
  const {setIsLoading}=useContext(UserContext);
  const router = useRouter();
  const searchParams = useSearchParams()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userPwdSchema),
    defaultValues:{
        email:searchParams.get('email') || '',
        token:params.token
    }
  })

  // handle form submit data
  const onSubmit = async (data:UserPwdSchemaType) => {
    setIsLoading(true);
    try {
      console.log('data===',data);
      const result =await updatePwd(data);
      console.log('result===',result);
      setIsLoading(false);
      const response= await result.json();
      if(result.status==200 || result.status==201){
        setError('');
        setIsLoading(false);
        router.push('/signin')
        toast.success(response.message);
      }else{
        setError(response.message);
      }
  
      // Handle successful login response
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("Error submitting form:" + error)
      // Handle login errors
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
    <div className="flex flex-wrap items-center">
      <Banner />

      <div className="w-full border-stroke dark:border-strokedark xl:w-1/2 xl:border-l-2">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <h2 className="mb-9 text-2xl font-bold text-black dark:text-white sm:text-title-xl2">
            Reset your password
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <EmailField label="Email" register={register} errorVal={errors} />
            </div>

            <div className="mb-6">
              <InputField 
                label='Password' 
                placeholder='Enter password' 
                isRequired={true} 
                type='password' 
                fieldName='password' 
                register={register} 
                errorVal={errors.password} 
                isFullWidth={true} 
                showPassword={showPassword} 
                setShowPassword={setShowPassword} 
                isPassword={true} 
              />
            </div>

            <div className="mb-6">
              <InputField 
                label='Confirm Password' 
                placeholder='Re-type password' 
                isRequired={true} 
                type='password' 
                fieldName='password_confirmation' 
                register={register} 
                errorVal={errors.password_confirmation} 
                isFullWidth={true} 
                showPassword={showCPassword} 
                setShowPassword={setCShowPassword} 
                isPassword={true} 
              />
            </div>

            <div className="mb-5">
              { error && <Error message={error} />}
              <input
                type="submit"
                value="Update"
                className="w-full mt-4 cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90"
              />
              {/* <Link href="dashboard" className="w-full cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90">Sign In</Link> */}
            </div>

          </form>

            <div className="mt-6 text-center">
              <p>
                Do you want to signin?{" "}
                <Link href="/signin" className="text-primary">
                  Click here
                </Link>
              </p>
            </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default UpdatePassword;
