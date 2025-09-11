import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { CourseDto } from "../dto/CourseDto";
import { getAllCoursesApiCall } from "../service/NovalearnService";
import Footer from "./Footer";

interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<CourseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Mock data for demonstration
  const mockReviews: Review[] = [
    {
      id: 1,
      userName: "John Smith",
      rating: 5,
      comment: "Excellent course! The instructor explains complex concepts very clearly. Highly recommended for beginners.",
      date: "2024-01-15",
      helpful: 12
    },
    {
      id: 2,
      userName: "Maria Garcia",
      rating: 4,
      comment: "Good content and well structured. Would have liked more practical examples but overall satisfied.",
      date: "2024-01-10",
      helpful: 8
    },
    {
      id: 3,
      userName: "David Johnson",
      rating: 5,
      comment: "This course exceeded my expectations. The projects were challenging and really helped solidify the concepts.",
      date: "2024-01-08",
      helpful: 15
    }
  ];

  const courseModules = [
    {
      title: "Introduction and Setup",
      lessons: [
        { title: "Course Overview", duration: "5:30", preview: true },
        { title: "Environment Setup", duration: "12:45", preview: false },
        { title: "First Steps", duration: "8:20", preview: false }
      ]
    },
    {
      title: "Core Concepts", 
      lessons: [
        { title: "Understanding Fundamentals", duration: "15:30", preview: false },
        { title: "Advanced Techniques", duration: "20:15", preview: false },
        { title: "Best Practices", duration: "18:45", preview: false }
      ]
    },
    {
      title: "Practical Applications",
      lessons: [
        { title: "Project 1: Building Your First App", duration: "35:20", preview: false },
        { title: "Project 2: Advanced Features", duration: "42:10", preview: false },
        { title: "Deployment and Testing", duration: "25:30", preview: false }
      ]
    }
  ];

  useEffect(() => {
    if (id) {
      getAllCoursesApiCall()
        .then(res => {
          const courseData = res.data.find((c: CourseDto) => c.courseId === parseInt(id));
          setCourse(courseData || null);
          setLoading(false);
        })
        .catch(err => {
          console.log(err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleEnroll = () => {
    setIsEnrolled(true);
    // TODO: Implement actual enrollment logic
    console.log("Enrolled in course:", course?.title);
  };

  const addToWishlist = () => {
    // TODO: Implement wishlist functionality
    console.log("Added to wishlist:", course?.title);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h2>
          <p className="text-gray-600 mb-8">The course you're looking for doesn't exist.</p>
          <Link to="/" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const avgRating = 4.6;
  const totalReviews = 1247;
  const studentsEnrolled = 8934;
  const totalHours = 12.5;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Course Header */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <nav className="text-sm text-gray-300 mb-4">
                <Link to="/" className="hover:text-white">Home</Link> / 
                <Link to={`/category/${course.category.toLowerCase()}`} className="hover:text-white ml-1">{course.category}</Link> / 
                <span className="ml-1">{course.title}</span>
              </nav>
              
              <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-gray-300 mb-6">{course.description}</p>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <span className="text-yellow-400 mr-2">{avgRating}</span>
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-300">({totalReviews} reviews)</span>
                </div>
                <span className="text-gray-300">{studentsEnrolled.toLocaleString()} students</span>
              </div>
              
              <p className="text-gray-300 mb-4">
                Created by <span className="text-purple-400 font-semibold">{course.teacherName}</span>
              </p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <span>📅 Last updated 1/2024</span>
                <span>🌐 English</span>
                <span>⏱️ {totalHours} total hours</span>
              </div>
            </div>
            
            {/* Course Preview/Enrollment */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden sticky top-8">
                {/* Course Image/Video */}
                <div className="aspect-video bg-gray-200 relative">
                  {course.imageBase64 ? (
                    <img 
                      src={`data:image/jpeg;base64,${course.imageBase64}`} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-purple-400 to-indigo-600 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">Course Preview</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <button className="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all">
                      <svg className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-gray-900">${course.fees}</span>
                      {Math.random() > 0.5 && (
                        <span className="text-lg text-gray-500 line-through ml-2">${(course.fees * 1.5).toFixed(2)}</span>
                      )}
                    </div>
                    <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
                      Limited time offer
                    </span>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {isEnrolled ? (
                      <button 
                        className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition-colors"
                        onClick={() => console.log("Go to course")}
                      >
                        Go to Course
                      </button>
                    ) : (
                      <button 
                        onClick={handleEnroll}
                        className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        Enroll Now
                      </button>
                    )}
                    
                    <button 
                      onClick={addToWishlist}
                      className="w-full border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Add to Wishlist
                    </button>
                  </div>
                  
                  <div className="text-center text-sm text-gray-600 mb-4">
                    30-Day Money-Back Guarantee
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900 mb-3">This course includes:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {totalHours} hours on-demand video
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        15 downloadable resources
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Full lifetime access
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Access on mobile and TV
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Certificate of completion
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="-mb-px flex space-x-8">
                {[
                  { id: "overview", name: "Overview" },
                  { id: "curriculum", name: "Curriculum" },
                  { id: "instructor", name: "Instructor" },
                  { id: "reviews", name: "Reviews" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? "border-purple-500 text-purple-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Tab Content */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              {activeTab === "overview" && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">What you'll learn</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {[
                      "Master the fundamentals of the subject",
                      "Build real-world projects from scratch",
                      "Understand advanced concepts and techniques",
                      "Get hands-on experience with industry tools",
                      "Learn best practices and coding standards",
                      "Prepare for certification exams"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">Requirements</h3>
                  <ul className="list-disc list-inside text-gray-700 mb-8 space-y-2">
                    <li>Basic computer literacy</li>
                    <li>No prior experience required</li>
                    <li>A computer with internet access</li>
                    <li>Willingness to learn and practice</li>
                  </ul>
                  
                  <h3 className="text-2xl font-bold mb-4">Description</h3>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      {course.description} This comprehensive course is designed to take you from a complete beginner 
                      to an advanced level, providing you with all the knowledge and skills you need to succeed.
                    </p>
                    <p>
                      Throughout this course, you'll work on real-world projects that will help you build a strong 
                      portfolio and gain the confidence to apply your new skills in professional settings.
                    </p>
                    <p>
                      Our expert instructor brings years of industry experience and will guide you through each 
                      concept with clear explanations and practical examples.
                    </p>
                  </div>
                </div>
              )}
              
              {activeTab === "curriculum" && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">Course Curriculum</h3>
                  <div className="space-y-4">
                    {courseModules.map((module, moduleIndex) => (
                      <div key={moduleIndex} className="border border-gray-200 rounded-lg">
                        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                          <h4 className="font-semibold text-gray-900">{module.title}</h4>
                          <p className="text-sm text-gray-600">{module.lessons.length} lessons</p>
                        </div>
                        <div className="divide-y divide-gray-200">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="px-4 py-3 flex items-center justify-between">
                              <div className="flex items-center">
                                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-gray-900">{lesson.title}</span>
                                {lesson.preview && (
                                  <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Preview</span>
                                )}
                              </div>
                              <span className="text-sm text-gray-500">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === "instructor" && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">About the Instructor</h3>
                  <div className="flex items-start space-x-6">
                    <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                      {course.teacherName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{course.teacherName}</h4>
                      <p className="text-gray-600 mb-4">Senior Software Developer & Course Instructor</p>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="flex items-center text-yellow-400 mb-1">
                            <span className="font-semibold mr-2">4.8</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">Instructor rating</p>
                        </div>
                        <div>
                          <p className="font-semibold">15,847</p>
                          <p className="text-sm text-gray-600">Students</p>
                        </div>
                        <div>
                          <p className="font-semibold">3,254</p>
                          <p className="text-sm text-gray-600">Reviews</p>
                        </div>
                        <div>
                          <p className="font-semibold">12</p>
                          <p className="text-sm text-gray-600">Courses</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        With over 10 years of experience in software development, I've worked with companies ranging 
                        from startups to Fortune 500 companies. I'm passionate about teaching and helping others 
                        achieve their career goals through technology education.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === "reviews" && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">Student Reviews</h3>
                  
                  {/* Rating Summary */}
                  <div className="flex items-center space-x-8 mb-8 bg-gray-50 p-6 rounded-lg">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 mb-2">{avgRating}</div>
                      <div className="flex text-yellow-400 justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">{totalReviews} reviews</p>
                    </div>
                    
                    <div className="flex-1">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center mb-2">
                          <span className="text-sm text-gray-600 w-8">{stars}★</span>
                          <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-yellow-400 h-2 rounded-full" 
                              style={{ width: `${Math.random() * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 w-12">{Math.floor(Math.random() * 50)}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Individual Reviews */}
                  <div className="space-y-6">
                    {mockReviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium">{review.userName.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="font-medium text-gray-900">{review.userName}</span>
                              <div className="flex text-yellow-400">
                                {[...Array(review.rating)].map((_, i) => (
                                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                  </svg>
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            <p className="text-gray-700 mb-3">{review.comment}</p>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              👍 Helpful ({review.helpful})
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Related Courses Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Students also bought</h4>
              <div className="space-y-4">
                {[
                  { title: "Advanced React Development", price: 89.99, rating: 4.7, students: 2340 },
                  { title: "Complete JavaScript Course", price: 79.99, rating: 4.8, students: 5680 },
                  { title: "Modern CSS & Sass", price: 59.99, rating: 4.6, students: 1890 }
                ].map((relatedCourse, index) => (
                  <div key={index} className="flex space-x-3 p-3 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                    <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">{relatedCourse.title}</h5>
                      <div className="flex items-center text-xs text-gray-600 mb-1">
                        <span className="text-yellow-500 mr-1">{relatedCourse.rating}</span>
                        <span>({relatedCourse.students})</span>
                      </div>
                      <div className="font-semibold text-gray-900">${relatedCourse.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
