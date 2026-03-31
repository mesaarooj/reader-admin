const BASE_URL='https://ereader-api.vercel.app/v1';
// const BASE_URL='http://localhost:3000/v1';

export const loginUrl=BASE_URL+'/auth/login';
export const sendPwdResetLinkUrl=BASE_URL+'/password-resets';
export const updatePwdUrl=BASE_URL+'/password-resets/reset';

export const usersUrl=(page:number,limit:number,query:string)=>BASE_URL+'/users?page='+page+'&limit='+limit+'&query='+query;
export const storeUserUrl=BASE_URL+'/auth/register';
export const updateUserUrl=(id:number)=>BASE_URL+'/users/'+id;
export const userUrl=(id:number)=>BASE_URL+'/users/'+id;
export const deleteUserUrl=(id:number)=>BASE_URL+'/users/'+id;
export const updateUserStatusUrl=(id:number)=>BASE_URL+'/users/status/'+id;
export const updateUserPwdUrl=(id:number)=>BASE_URL+'/users/'+id+'/update-password';

export const activityLogUrl=(page:number,limit:number,query:string)=>BASE_URL+'/activity-logs?page='+page+'&limit='+limit+'&query='+query;

export const emailTemplatesUrl=(page:number,limit:number,query:string)=>BASE_URL+'/email-template?page='+page+'&limit='+limit+'&query='+query;
export const storeEmailTemplateUrl=BASE_URL+'/email-template';
export const updateEmailTemplateUrl=(id:string)=>BASE_URL+'/email-template/'+id;
export const updateEmailTemplateStatusUrl=(id:string)=>BASE_URL+'/email-template/status/'+id;
export const emailTemplateUrl=(id:string)=>BASE_URL+'/email-template/'+id;

export const booksUrl=(filterParams:string)=>BASE_URL+'/books?'+filterParams;
export const storeBookUrl=BASE_URL+'/books';
export const updateBookUrl=(id:number)=>BASE_URL+'/books/'+id;
export const deleteBookUrl=(id:number)=>BASE_URL+'/books/'+id;
export const bookUrl=(id:number)=>BASE_URL+'/books/'+id;
export const updateBookStatusUrl=BASE_URL+'/books/status/update/';

export const languagesUrl=(page:number,limit:number,query:string)=>BASE_URL+'/languages?page='+page+'&limit='+limit+'&query='+query;
export const storeLanguageUrl=BASE_URL+'/languages';
export const updateLanguageUrl=(id:number)=>BASE_URL+'/languages/'+id;
export const deleteLanguageUrl=(id:number)=>BASE_URL+'/languages/'+id;
export const languageUrl=(id:number)=>BASE_URL+'/languages/'+id;
export const updateLanguageStatusUrl=(id:number)=>BASE_URL+'/languages/status/'+id;
export const activeLanguagesUrl=BASE_URL+'/languages/status/getActive';

export const universitiesUrl=(query:string)=>BASE_URL+'/university/all/universities?query='+query;
export const universitiesWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/university?page='+page+'&limit='+limit+query;
export const storeUniversityUrl=BASE_URL+'/university';
export const updateUniversityUrl=(id:number)=>BASE_URL+'/university/'+id;
export const deleteUniversityUrl=(id:number)=>BASE_URL+'/university/'+id;
export const universityUrl=(id:number)=>BASE_URL+'/university/'+id;
export const updateUniversityStatusUrl=(id:number)=>BASE_URL+'/university/status/'+id;

export const semestersUrl=(query:string)=>BASE_URL+'/semester/all/semesters?query='+query;
export const semestersWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/semester?page='+page+'&limit='+limit+'&query='+query;
export const storeSemesterUrl=BASE_URL+'/semester';
export const updateSemesterUrl=(id:number)=>BASE_URL+'/semester/'+id;
export const deleteSemesterUrl=(id:number)=>BASE_URL+'/semester/'+id;
export const semesterUrl=(id:number)=>BASE_URL+'/semester/'+id;
export const updateSemesterStatusUrl=(id:number)=>BASE_URL+'/semester/status/'+id;

export const courseWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/course?page='+page+'&limit='+limit+'&query='+query;
export const coursesUrl=(query:string)=>BASE_URL+'/course/all/courses?query='+query;
export const storeCourseUrl=BASE_URL+'/course';
export const updateCourseUrl=(id:number)=>BASE_URL+'/course/'+id;
export const deleteCourseUrl=(id:number)=>BASE_URL+'/course/'+id;
export const courseUrl=(id:number)=>BASE_URL+'/course/'+id;
export const updateCourseStatusUrl=(id:number)=>BASE_URL+'/course/status/'+id;
export const courseByUniversityUrl=(universityId:number,query:string)=>BASE_URL+'/course/university/'+universityId+'/courses?'+'&query='+query;

export const sourcesUrl=(params:string)=>BASE_URL+'/source/'+params;

export const customersUrl=(param:string)=>BASE_URL+'/customers'+param;
export const customersStatusUpdateUrl=(id:number)=>BASE_URL+'/customers/status/'+id;

export const authorsUrl=(params:string)=>BASE_URL+'/authors/'+params; 
export const authorsWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/authors/getList/pagination?page='+page+'&limit='+limit+query;
export const storeAuthorUrl=BASE_URL+'/authors';
export const updateAuthorUrl=(id:number)=>BASE_URL+'/authors/'+id;
export const deleteAuthorUrl=(id:number)=>BASE_URL+'/authors/'+id;
export const authorUrl=(id:number)=>BASE_URL+'/authors/'+id;
export const updateAuthorStatusUrl=(id:number)=>BASE_URL+'/authors/status/'+id;
export const authorByNameUrl=(name:string)=>BASE_URL+'/authors/findByName/get'+name;

export const publishersUrl=(params:string)=>BASE_URL+'/publisher/'+params;
export const storePublisherUrl=BASE_URL+'/publisher';
export const publishersWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/publisher/getList/pagination?page='+page+'&limit='+limit+query;
export const updatePublisherUrl=(id:number)=>BASE_URL+'/publisher/'+id;
export const deletePublisherUrl=(id:number)=>BASE_URL+'/publisher/'+id;
export const publisherUrl=(id:number)=>BASE_URL+'/publisher/'+id;
export const updatePublisherStatusUrl=(id:number)=>BASE_URL+'/publisher/status/'+id;
export const publisherByNameUrl=(name:string)=>BASE_URL+'/publisher/findByName/get'+name;

export const categoriesUrl=(params:string)=>BASE_URL+'/categories/'+params;
export const parentCategoriesUrl=(params:string)=>BASE_URL+'/categories/getCategories/parent'+params;
export const storeCategoryUrl=BASE_URL+'/categories';
export const categoriesWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/categories/getList/pagination?page='+page+'&limit='+limit+query;
export const updateCategoryUrl=(id:number)=>BASE_URL+'/categories/'+id;
export const deleteCategoryUrl=(id:number)=>BASE_URL+'/categories/'+id;
export const categoryUrl=(id:number)=>BASE_URL+'/categories/'+id;
export const updateCategoryStatusUrl=(id:number)=>BASE_URL+'/categories/status/'+id;

export const sourcseUrl=(params:string)=>BASE_URL+'/source/'+params;
export const storeSourceUrl=BASE_URL+'/source';
export const sourceWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/source/getList/pagination?page='+page+'&limit='+limit+query;
export const updateSourceUrl=(id:number)=>BASE_URL+'/source/'+id;
export const deleteSourceUrl=(id:number)=>BASE_URL+'/source/'+id;
export const sourceUrl=(id:number)=>BASE_URL+'/source/'+id;
export const updateSourceStatusUrl=(id:number)=>BASE_URL+'/source/status/'+id;

export const extentasUrl=(params:string)=>BASE_URL+'/extenta/all/extenta/'+params;
export const storeExtentaUrl=BASE_URL+'/extenta';
export const extentaWithPaginationUrl=(page:number,limit:number,query:string)=>BASE_URL+'/extenta/?page='+page+'&limit='+limit+query;
export const updateExtentaUrl=(id:number)=>BASE_URL+'/extenta/'+id;
export const deleteExtentaUrl=(id:number)=>BASE_URL+'/extenta/'+id;
export const extentaUrl=(id:number)=>BASE_URL+'/extenta/'+id;
export const updateExtentaStatusUrl=(id:number)=>BASE_URL+'/extenta/status/'+id;

export const currenciesUrl=(params:string)=>BASE_URL+'/currency/'+params;

export const extentaBooksUrl=(filterParams:string)=>BASE_URL+'/extenta-books?'+filterParams;
export const extentaBookUrl=(id:number)=>BASE_URL+'/extenta-books/'+id;
export const storeExtentaBookUrl=BASE_URL+'/extenta-books';
export const updateExtentaBookUrl=(id:number)=>BASE_URL+'/extenta-books/'+id;
export const deleteExtentaBookUrl=(id:number)=>BASE_URL+'/extenta-books/'+id;
export const updateExtentaBookStatusUrl=(id:number)=>BASE_URL+'/extenta-books/status/'+id;
export const bulkUpdateExtentaBookStatusUrl=BASE_URL+'/extenta-books/bulk-status/update';

export const missionsWithPaginationUrl=(filterParams:string)=>BASE_URL+'/mission?'+filterParams;
export const missionUrl=(key:string)=>BASE_URL+'/mission/'+key;
export const storeMissionUrl=BASE_URL+'/mission';
export const updateMissionUrl=(key:string)=>BASE_URL+'/mission/'+key;
export const deleteMissionUrl=(key:string)=>BASE_URL+'/mission/'+key;
export const updateMissionStatusUrl=(key:string)=>BASE_URL+'/mission/status/'+key;
export const missionsUrl=BASE_URL+'/mission/all/missions';

