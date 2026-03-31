'use client'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import React,{useContext, useState} from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation'
import Error from "@/components/Alerts/Error";
import { authenticate } from "@/services";
import Cookie from 'js-cookie';
import toast from "react-hot-toast";
import UserContext from "@/context/UserContext";
import Banner from "@/components/Layouts/Banner";
import { UserLoginSchemaType, userLoginSchema } from "../validation/userLoginSchema";
import ContentLoader from "@/components/ContentLoader";
import EmailField from "@/components/FormElements/InputField/EmailField";
import InputField from "@/components/FormElements/InputField/InputField";
import Checkbox from "@/components/FormElements/Checkbox/Checkbox";

const SignIn = () => {
  const [error,setError]=useState("");
  const [isChecked,setIsChecked]=useState(false);
  const {setUser}=useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword,setShowPassword]=useState(false);
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userLoginSchema),
  })

  // handle form submit data
  const onSubmit = async (data:UserLoginSchemaType) => {
    setIsLoading(true);
    try {
    console.log('sigin data==',data);
      const result =await authenticate(data)
      setIsLoading(false);
      const response= await result.json();
      const resData = response.data;
      if(result.status==200){
        setError('');
        
        const user=JSON.stringify(resData.user);

        // set cookies token
        const token =resData.access_token
        Cookie.set('authToken',token,{
          expires:1/24,
          secure:true,
          sameSite:'Strict'
        })

        // store user info to browser local storage
        localStorage.setItem('access_token',resData.access_token);
        localStorage.setItem('user',user);

        // set data to context
        setUser(resData.user);
        setIsLoading(false);
        toast.success(response.message)
        router.push('/dashboard')
      }else{
        setIsLoading(false);
        setError(response.message);
      }
  
      // Handle successful login response
    } catch (error) {
      setIsLoading(false);
      console.error("Error submitting login form:", error);
      setError("Error submitting login form:" + error)
      // Handle login errors
    }
  };


  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default m-10 dark:border-strokedark dark:bg-boxdark">
    <div className="flex flex-wrap items-center">
      <Banner />
      <div className="w-full border-stroke dark:border-strokedark xl:w-1/2 xl:border-l-2">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <span className="mb-1.5 block font-medium">Welcome</span>
          <h2 className="mb-9 text-2xl font-bold text-black dark:text-white sm:text-title-xl2">
            Sign In to Athena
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

            <div className="mb-4">
               <Checkbox label="Remember me" isChecked={isChecked} setIsChecked={setIsChecked} register={register} fieldName="rememberMe" />
            </div>

            <div className="mb-5">
              { error && <Error message={error} />}
              { isLoading && <ContentLoader />}
              <input
                type="submit"
                value="Sign In"
                className="w-full mt-4 cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90"
              />
              
            </div>

          </form>

            <div className="mt-6 text-center">
              <p>
                Forget your passwor?{" "}
                <Link href="/password-reset" className="text-primary">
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

export default SignIn;
