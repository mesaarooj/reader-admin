'use client'
import React,{useContext, useState} from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation'
import Error from "@/components/Alerts/Error";
import { sendPwdResetLink } from "@/services";
import toast from "react-hot-toast";
import UserContext from "@/context/UserContext";
import Banner from "@/components/Layouts/Banner";
import EmailField from "@/components/FormElements/InputField/EmailField";
import { EmailSchemaType, emailSchema } from "../validation/EmailSchema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import ContentLoader from "@/components/ContentLoader";

const ResetPassword = () => {
  const [error,setError]=useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(emailSchema),
  })


  // handle form submit data
    const onSubmit = async (data:EmailSchemaType) => {
    setIsLoading(true);
    try {
      const result =await sendPwdResetLink(data)
      console.log('reset status==',result.status);
      const response = await result.json();
      setIsLoading(false);
      if(result.status==200 || result.status==201){
        setError('');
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
            Reset password
          </h2>
          <p className="mb-7.5">Enter your email address to receive a password reset link.</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <EmailField label="Email" register={register} errorVal={errors} />
            </div>

            <div className="mb-5">
              { error && <Error message={error} />}
              { isLoading && <ContentLoader />}
              <input
                type="submit"
                value="Send password reset link"
                className="w-full mt-4 cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90"
              />
              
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

export default ResetPassword;
