import { useState } from "react";
import { useParams } from "react-router-dom";
import type { CourseLessonDto } from "../dto/CourseLessonDto";
import { createCourseLessons } from "../service/NovalearnService";

export default function CreateLessons() {
    const { id } = useParams();

    const [lessonName, setLessonName] = useState<string>('');
    const [lessonLink, setLessonLink] = useState<string>('');
    const [alertMessage, setAlertMessage] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const courseLesson: CourseLessonDto = {
            courseId: Number(id),
            lessonName,
            lessonLink
        };

        try {
            const res = await createCourseLessons(courseLesson);
            console.log(res.data);
            setAlertMessage(`Lesson "${lessonName}" created successfully!`);
            setLessonName("");
            setLessonLink("");
        } catch (err: any) {
            console.error(err);
            setAlertMessage(`Error creating lesson: ${err.message}`);
        } finally {
            setIsLoading(false);
            // setTimeout(() => {
            //     setAlertMessage('');
            // }, 3000);
        };
    }

        return (
            <div className="max-w-lg mx-auto p-4 md:p-6 lg:p-8 bg-white rounded shadow-md mt-6">
                <h2 className="text-lg font-bold mb-4">Create Lesson</h2>
                {
                    alertMessage && (
                        <div className="mb-4 p-3 bg-green-100 text-green-800 border border-green-200 rounded">
                            {alertMessage}
                        </div>
                    )
                }
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label
                            htmlFor="lessonName"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Lesson Name
                        </label>
                        <input
                            type="text"
                            id="lessonName"
                            value={lessonName}
                            onChange={(e) => setLessonName(e.target.value)}
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Enter lesson name"
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="lessonLink"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Lesson Link
                        </label>
                        <input
                            type="url"
                            id="lessonLink"
                            value={lessonLink}
                            onChange={(e) => setLessonLink(e.target.value)}
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Enter lesson link"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-2 px-4 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 focus:ring-indigo-500 focus:ring-offset-2 ${isLoading ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                    >
                        {isLoading ? "Creating..." : "Create Lesson"}
                    </button>
                </form>
            </div>
        );
    }

