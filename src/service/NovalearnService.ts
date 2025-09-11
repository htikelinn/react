import axios from "axios";
import { getToken } from "./AuthService";
import type { CategoryDto } from "../dto/CategoryDto";
import type { CourseDto } from "../dto/CourseDto";
import type { CourseLessonDto } from "../dto/CourseLessonDto";

axios.interceptors.request.use(function (config) {
    config.headers['Authorization'] = getToken();
    return config;
  }, function (error) {
    return Promise.reject(error);
  },
  { synchronous: true, runWhen: () => true}
);
const NOVALEARN_BACKEND_URL = "http://localhost:8080/api/nova-learn";

export const getAllLessonsByCourseApiCall = (courseId:number ) =>
  axios.get(`${NOVALEARN_BACKEND_URL}/list-lessons/${courseId}`);

export const createCourseLessons = (courseLessonDto: CourseLessonDto) =>{
  return axios.post(`${NOVALEARN_BACKEND_URL}/create-lessons`, courseLessonDto);
}

export const getAllCoursesApiCall = ()=>
    axios.get<CourseDto[]>(`${NOVALEARN_BACKEND_URL}/list-course`);

export const getAllCoursesByTeacherNameApiCall = (name: string) =>
  axios.get(`${NOVALEARN_BACKEND_URL}/list-course-by-teacher/${name}`);

export const getCategoriesApiCall = ()=>
    axios.get<CategoryDto[]>(`${NOVALEARN_BACKEND_URL}/list-category`);

export const createCategoryApiCall = (categoryDto:CategoryDto)=>
    axios.post(`${NOVALEARN_BACKEND_URL}/create-category`, categoryDto);

export const createCourseAipCall = (courseFormData:FormData)=>
    axios.post(`${NOVALEARN_BACKEND_URL}/create-course`, courseFormData);

export const deleteCourseApiCall = (courseId:number)=>
  axios.delete(`${NOVALEARN_BACKEND_URL}/delete-course/${courseId}`)