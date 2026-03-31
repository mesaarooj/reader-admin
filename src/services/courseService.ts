import { CourseAddModel } from "@/types/interfaces/course/courseAddModel";
import { courseByUniversityUrl, courseUrl, courseWithPaginationUrl, coursesUrl, deleteCourseUrl,storeCourseUrl, updateCourseStatusUrl, updateCourseUrl } from "@/utils/apiUrls";

export async function getCourseList(query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(coursesUrl(query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getCourseByUniversity(id:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(courseByUniversityUrl(id,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }
  
  export async function getCourses(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(courseWithPaginationUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getCourse(id:number){
    const token=localStorage.getItem('access_token');
      const response = await fetch(courseUrl(id), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeCourse(data:CourseAddModel){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeCourseUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateCourse(data:CourseAddModel,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateCourseUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }

  export async function deleteCourse(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(deleteCourseUrl(id), {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({id:id})
      });
  
    return response;
  }

  export async function updateCourseStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateCourseStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }
