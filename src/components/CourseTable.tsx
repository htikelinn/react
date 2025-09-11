
import { useEffect, useState } from "react"
import type { CourseDto } from "../dto/CourseDto"
import { deleteCourseApiCall, getAllCoursesByTeacherNameApiCall } from "../service/NovalearnService";
import { getLoggedInUserName } from "../service/AuthService";
import { MdDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";


export default function CourseTable() {
  const [courses, setCourses] = useState<CourseDto[]>([]);
  const loggedInUserName = getLoggedInUserName() as string;

  useEffect(() => {
    fetchAllCoursesByTeacherName(loggedInUserName);
  }, []);

  const fetchAllCoursesByTeacherName = (name: string) => {
    getAllCoursesByTeacherNameApiCall(name)
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }

  const deleteCourseHandler = (courseId: number) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      deleteCourseApiCall(courseId)
        .then(res => {
          console.log(res.data);
          fetchAllCoursesByTeacherName(loggedInUserName);
        })
        .catch(err => console.log(err));

    }
  }

  return (
    <div className="container mt-5 mx-auto p-10 bg-white shadow-md rounded">
      <h1 className="text-3xl text-black font-bold text-center p-3">Course Table</h1>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead className="bg-gray-200 text-gray-600">
            <tr>
              <th scope="col" className="py-2 px-4">Course Id</th>
              <th scope="col" className="py-2 px-4">Course Name</th>
              <th scope="col" className="py-2 px-4">Course Fees</th>
              <th scope="col" className="py-2 px-4">Course Description</th>
              <th scope="col" className="py-2 px-4">Course Category</th>
              <th scope="col" className="py-2 px-4">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-600">
            {courses.map((course, index) => (
              <tr
                key={course.courseId}
                className={`${index % 2 === 0 ? "bg-white" : "bg-gray-100"
                  } hover:bg-gray-200`}
              >
                <th scope="row" className="py-2 px-4">
                  {course.courseId}
                </th>
                <td className="py-2 px-4">{course.title}</td>
                <td className="py-2 px-4">{course.fees}</td>
                <td className="py-2 px-4">{course.description}</td>
                <td className="py-2 px-4">{course.category}</td>
                <td className="py-2 px-4">
                  {/* <div className="flex items-center"> */}
                  <button
                    type="button"
                    onClick={() => deleteCourseHandler(course.courseId)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded shadow-md transition duration-300 ease-in-out"
                  >
                    <MdDeleteForever size={25} className="text-white me-2" />
                    <span className="text-sm">Delete Course</span>
                  </button>
                  <Link
                    to={`/dashboard/create-lessons/${course.courseId}`}
                    className="ms-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded"
                  >
                    Create Lessons
                  </Link>
                  <Link
                    to={`/dashboard/list-course-lessons/${course.courseId}`}
                    className="ms-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Details
                  </Link>

                  {/* </div> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}