"use client"
import { UserSchemaType, userSchema } from '@/app/validation/userSchema'
import IndexButton from '@/components/Buttons/IndexButton'
import SaveButton from '@/components/Buttons/SaveButton'
import ContentLoader from '@/components/ContentLoader'
import InputField from '@/components/FormElements/InputField/InputField'
import DefaultLayout from '@/components/Layouts/DefaultLayout'
import { storeUser } from '@/services'
import { removeCredential } from '@/services/authServices'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

const AddUser = () => {
  const [showPassword,setShowPassword]=useState(false);
  const [showCPassword,setCShowPassword]=useState(false);
  const [isLoading,setIsLoading]=useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(userSchema)
  })

  const onSubmit = async (data:UserSchemaType) => {
    setIsLoading(true);
    try {
      console.log('data info===',data);
      const result = await storeUser(data);
      setIsLoading(false);
      const response = await result.json();

       // check if the user is not authorized

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if(result.status == 200 || result.status == 201){
        setIsLoading(false);
        toast.success(response.message);
        return router.push('/users');
      } else {
        toast.error(response.message)
        return;
      }
  
      // Handle successful login response
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error submitting form:" + error)
      return;
      // Handle login errors
    }
  };

  return (
    <DefaultLayout>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="border-b py-5 border-stroke px-6.5 dark:border-strokedark flex flex-wrap flex-column md:flex-row items-center justify-between">
              <h3 className="font-medium text-black dark:text-white">
                Add User
              </h3>
               {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title='Go to users' url="/users" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                 <InputField label='Full name' placeholder='Enter your name' isRequired={true} type='text' fieldName='name' register={register} errorVal={errors.name} isFullWidth={false} />
                </div>

                <InputField label='Email' placeholder='Enter email address' isRequired={true} type='email' fieldName='email' register={register} errorVal={errors.email} isFullWidth={true} />
                <InputField label='Password' placeholder='Enter password' isRequired={true} type='password' fieldName='password' register={register} errorVal={errors.password} isFullWidth={true} showPassword={showPassword} setShowPassword={setShowPassword} isPassword={true} />
                <InputField label='Confirm Password' placeholder='Re-type password' isRequired={true} type='password' fieldName='password_confirmation' register={register} errorVal={errors.password_confirmation} isFullWidth={true} showPassword={showCPassword} setShowPassword={setCShowPassword} isPassword={true} />
                {isLoading && 
                  <div className="flex justify-center items-center">
                    <ContentLoader />
                  </div>
                }
                <SaveButton label='Save' />
              </div>
            </form>

          </div>
        </div>    
      </div>
    </DefaultLayout>
  )
}

export default AddUser