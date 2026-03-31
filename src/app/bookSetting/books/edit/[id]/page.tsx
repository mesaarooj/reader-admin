"use client";
import { bookSchema } from "@/app/validation/bookSchema";
import { useFormik } from "formik";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { removeCredential } from "@/services/authServices";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import DropzoneField from "@/components/FormElements/fileUpload/DropzoneField";
import MultiSelectDropdownWithCreate from "@/components/FormElements/select/MultiSelectDropdownWithCreate";
import InputFieldDate from "@/components/FormElements/InputField/InputFieldDate";
import BookEditHook from "@/hooks/book/bookEditHook";
import SingleSelectDropdown from "@/components/FormElements/select/SingleSelectDropdown";
import { updateBook } from "@/services/bookService";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import SmContentLoader from "@/components/SmContentLoader";

const EditBook = ({ params }: { params: { id: string } }) => {
  const {
    uploadedFile,
    setUploadedFile,
    createAuthor,
    getAuthors,
    createPublisher,
    getPublishers,
    createCategory,
    getCategories,
    currencyList,
    authorLoader,
    publisherLoader,
    categoryLoader,
    book,
    selectedCurrency,
    authorSelectedOptions,
    setAuthorSelectedOptions,
    publisherSelectedOptions,
    setPublisherSelectedOptions,
    categorySelectedOptions,
    setCategorySelectedOptions,
    isLoading,
    setIsLoading,
    initialValues
  }=BookEditHook(params.id);
  const router = useRouter();

  const {
    values,
    setValues,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
  } = useFormik({
    initialValues: initialValues,
    validateOnChange: true,
    enableReinitialize: true,
    validationSchema: bookSchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("isbn", values.isbn || "");
        formData.append("publishedDate", values.publishedDate);
        formData.append("authorIds", JSON.stringify(values.authorIds));
        formData.append("publisherIds", JSON.stringify(values.publisherIds));
        formData.append("categoryIds", JSON.stringify(values.categoryIds));
        formData.append("fileType", values.file?.type || "");
        if (
          values.price != "" &&
          values.price != null &&
          values.price != undefined &&
          values.price!
        ) {
          formData.append("price", values.price?.toString());
        }
        if (
          values.list_price != "" &&
          values.list_price != null &&
          values.list_price != undefined &&
          values.list_price!
        ) {
          formData.append("list_price", values.list_price?.toString());
        }
        if (
          values.digital_price != "" &&
          values.digital_price != null &&
          values.digital_price != undefined &&
          values.digital_price!
        ) {
          formData.append("digital_price", values.digital_price?.toString());
        }
        if (
          values.margin != "" &&
          values.margin != null &&
          values.margin != undefined &&
          values.margin!
        ) {
          formData.append("margin", values.margin?.toString());
        }
        if (
          values.margin_percent != "" &&
          values.margin_percent != null &&
          values.margin_percent != undefined &&
          values.margin_percent!
        ) {
          formData.append("margin_percent", values.margin_percent?.toString());
        }

        formData.append("currency", values.currency);
        formData.append("pages", values.pages?.toString() || "");
        formData.append("imprint", values.imprint || "");

        formData.append("file", values.file || "");
        formData.append("thumbnail", values.thumbnail || "");
        console.log("values=====",values);

        const result = await updateBook(formData,parseInt(params.id));
        setIsLoading(false);
        const response = await result.json();
        console.log("response update=====", response);

        // check if the user is not authorized
        if (response.statusCode == 401) {
          removeCredential();
          return router.push("/signin");
        }

        if (result.status == 200 || result.status == 201) {
          action.resetForm();
          toast.success(response.message);
          return router.push("/bookSetting/books");
        } else {
          toast.error(response.message);
          return;
        }

        // Handle successful login response
      } catch (error) {
        console.error("Error submitting form:", error);
        toast.error("Error submitting form:" + error);
        return;
        // Handle login errors
      }
    },
  });


  useEffect(() => {
    if(book){
      setValues(book);
    }
  }, []);

  if (!book) {
    return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Book
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to books" url="/bookSetting/books" />
              </div>
              {/* button end */}

              <div className="flex items-center justify-center w-full h-96">
                <ContentLoader />
              </div>

            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
    )
  }
  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Book
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to books" url="/bookSetting/books" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <DropzoneField
                    setUploadedFile={setUploadedFile}
                    uploadedFile={uploadedFile}
                    setFieldValue={setFieldValue}
                    coverUrl={values.thumbnail_path}
                    setAuthorSelectedOptions={setAuthorSelectedOptions}
                    setPublisherSelectedOptions={setPublisherSelectedOptions}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Title"
                    placeholder="Enter title"
                    isRequired={true}
                    fieldName="title"
                    errorVal={errors.title && touched.title ? errors.title : ""}
                    isFullWidth={false}
                    value={values?.title || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="Total pages"
                    placeholder="Enter page count"
                    isRequired={true}
                    fieldName="pages"
                    errorVal={errors.pages && touched.pages ? errors.pages : ""}
                    isFullWidth={false}
                    value={values?.pages || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                   
                  <MultiSelectDropdownWithCreate
                    isLoading={authorLoader}
                    selectedOptions={authorSelectedOptions}
                    setSelectedOptions={setAuthorSelectedOptions}
                    getOptions={getAuthors}
                    optionCreate={createAuthor}
                    label="Authors"
                    setFieldValue={setFieldValue}
                    placeholder="Select authors..."
                    isRequired={true}
                    fieldName="authorIds"
                    isFullWidth={false}
                    errorVal={
                      errors.authorIds && touched.authorIds
                        ? errors.authorIds
                        : ""
                    }
                    defaultValue={values?.authorIds}
                  />

                  <MultiSelectDropdownWithCreate
                    isLoading={publisherLoader}
                    selectedOptions={publisherSelectedOptions}
                    setSelectedOptions={setPublisherSelectedOptions}
                    optionCreate={createPublisher}
                    getOptions={getPublishers}
                    label="Publishers"
                    setFieldValue={setFieldValue}
                    placeholder="Select publishers..."
                    isRequired={true}
                    fieldName="publisherIds"
                    isFullWidth={false}
                    errorVal={
                      errors.publisherIds && touched.publisherIds
                        ? errors.publisherIds
                        : ""
                    }
                  />
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <MultiSelectDropdownWithCreate
                    isLoading={categoryLoader}
                    selectedOptions={categorySelectedOptions}
                    setSelectedOptions={setCategorySelectedOptions}
                    optionCreate={createCategory}
                    getOptions={getCategories}
                    label="Category"
                    setFieldValue={setFieldValue}
                    placeholder="Select categories..."
                    isRequired={true}
                    fieldName="categoryIds"
                    isFullWidth={false}
                    errorVal={
                      errors.categoryIds && touched.categoryIds
                        ? errors.categoryIds
                        : ""
                    }
                  />

                  <InputFieldDate
                    label="Published date"
                    placeholder="Enter published date"
                    isRequired={true}
                    fieldName="publishedDate"
                    setFieldValue={setFieldValue}
                    errorVal={
                      errors.publishedDate && touched.publishedDate
                        ? errors.publishedDate
                        : ""
                    }
                    isFullWidth={false}
                    value={values?.publishedDate || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Imprint name"
                    placeholder="Enter imprint name"
                    isRequired={false}
                    fieldName="imprint"
                    errorVal={
                      errors.imprint && touched.imprint ? errors.imprint : ""
                    }
                    isFullWidth={false}
                    value={values?.imprint || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="ISBN"
                    placeholder="Enter isbn"
                    isRequired={false}
                    fieldName="isbn"
                    errorVal={errors.isbn && touched.isbn ? errors.isbn : ""}
                    isFullWidth={false}
                    value={values?.isbn || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <SingleSelectDropdown
                    options={currencyList}
                    selectedOptions={selectedCurrency || {label:'Select currency',value:''}}
                    setFieldValue={setFieldValue}
                    label="Currency"
                    placeholder="Select currency"
                    isRequired={true}
                    fieldName="currency"
                    errorVal={
                      errors.currency && touched.currency ? errors.currency : ""
                    }
                    isFullWidth={false}
                  />

                  <InputField
                    label="Price"
                    placeholder="Enter price"
                    isRequired={true}
                    fieldName="price"
                    errorVal={errors.price && touched.price ? errors.price : ""}
                    isFullWidth={false}
                    value={values?.price || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Digital price"
                    placeholder="Enter digital price"
                    isRequired={false}
                    fieldName="digital_price"
                    errorVal={
                      errors.digital_price && touched.digital_price
                        ? errors.digital_price
                        : ""
                    }
                    isFullWidth={false}
                    value={values?.digital_price || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="List price"
                    placeholder="Enter list price"
                    isRequired={false}
                    fieldName="list_price"
                    errorVal={
                      errors.list_price && touched.list_price
                        ? errors.list_price
                        : ""
                    }
                    isFullWidth={false}
                    value={values?.list_price || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Margin"
                    placeholder="Enter margin"
                    isRequired={false}
                    fieldName="margin"
                    errorVal={
                      errors.margin && touched.margin ? errors.margin : ""
                    }
                    isFullWidth={false}
                    value={values?.margin || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex gap-6 xl:flex-row">                

                  {book.status != null ? (
                    <SwitchInput
                      label="Status"
                      fieldName="status"
                      defaultVal={String(values.status)}
                      setFieldValue={setFieldValue}
                    />
                  ) : (
                    <SmContentLoader />
                  )}

                </div>
              </div>

              {isLoading && (
                <div className="flex items-center justify-center">
                  <ContentLoader />
                </div>
              )}
              <SaveButton label="update" />
              {/* </div> */}
            </form>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default EditBook;
