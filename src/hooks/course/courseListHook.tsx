import { deleteCourse, getCourses, updateCourseStatus } from "@/services";
import { removeCredential } from "@/services/authServices";
import { Course } from "@/types/interfaces/course/course";
import { CourseAddModel } from "@/types/interfaces/course/courseAddModel";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const CourseListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState<Course[] | []>([]);
  const [course, setCourse] = useState<Course | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setCourse(null);
  };

  const getCourseList = async (
    pageNum: number,
    limit: number,
    query: string,
  ) => {
    setIsLoading(true);
    try {
      const result = await getCourses(pageNum, limit, query);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;
      console.log("resData:", resData);

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setCourses(resData.courses);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log("Exception:author load:", error);
      toast.success("Exception:author load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number, status: boolean) => {
    try {
      setIsLoading(true);
      const result = await updateCourseStatus(id, status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
         // update status in the list
         const newDatas = Array.isArray(courses) && courses.length > 0 && courses.map((item:CourseAddModel,index:number) => {
          if (item.id === id) {
            return { ...item, status: newData.status };
          }
          return item;
        }) as Course[] || [];
        setCourses(newDatas);
        // end status update in the list
        toast.success(response.message);
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        return;
      }
    } catch (error) {
      console.error("Exception:status handler:", error);
      toast.success("Exception:status handler: " + error);
      return;
    }
  };

  const deleteHandler = async (id: number) => {
    try {
      setIsLoading(true);
      const result = await deleteCourse(id);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setCourses((prevState) => prevState.filter((item) => item.id !== id));
        // end delete from the list

        setIsOpen(false);
        return;
      } else {
        toast.error(response.message);
        setIsOpen(false);
      }
    } catch (error) {
      console.error("Exception:delete handler:", error);
      toast.success("Exception:delete handler: " + error);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (searchParam != "" && searchParam != null) {
      getCourseList(0, itemsPerPage, "&query=" + searchParam);
    } else {
      getCourseList(currentPage, itemsPerPage, "");
    }
  }, [currentPage, itemsPerPage, searchParam]);

  return {
    isLoading,
    courses,
    isOpen,
    onClose,
    setIsOpen,
    course,
    setCourse,
    currentPage,
    setCurrentPage,
    totalPage,
    itemsPerPage,
    setItemsPerPage,
    searchParam,
    setSearchParam,
    deleteHandler,
    deleteLoader,
    statusHandler,
  };
};

export default CourseListHook;
