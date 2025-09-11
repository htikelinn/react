import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import type { CourseLessonDto } from '../dto/CourseLessonDto';
import { getAllLessonsByCourseApiCall } from '../service/NovalearnService';

export default function CreateLessonTable() {

    const {id} = useParams();
    const [lessons, setLessons] = useState<CourseLessonDto[]>([]);
    
    useEffect(() => {
        getAllLessonsByCourseApiCall(Number(id)
    ).then(res => setLessons(res.data))
    .catch(err => console.log(err));
    }, []);

  return (
    <div>
      <h2 className='text-3xl font-bold text-center text-purple-600'>Course Lessons - CourseId : {id}</h2>
    </div>
  )
}
