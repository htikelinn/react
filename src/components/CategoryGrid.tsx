import { Link } from "react-router-dom";

interface Category {
  name: string;
  icon: string;
  courseCount: number;
  color: string;
  description: string;
}

export default function CategoryGrid() {
  const categories: Category[] = [
    {
      name: "Development",
      icon: "💻",
      courseCount: 125,
      color: "from-blue-400 to-blue-600",
      description: "Web, Mobile & Software Development"
    },
    {
      name: "Business",
      icon: "📊",
      courseCount: 89,
      color: "from-green-400 to-green-600",
      description: "Entrepreneurship, Management & Strategy"
    },
    {
      name: "Finance & Accounting",
      icon: "💰",
      courseCount: 67,
      color: "from-yellow-400 to-yellow-600",
      description: "Financial Planning & Analysis"
    },
    {
      name: "IT & Software",
      icon: "⚙️",
      courseCount: 98,
      color: "from-purple-400 to-purple-600",
      description: "Network, Security & Cloud Computing"
    },
    {
      name: "Design",
      icon: "🎨",
      courseCount: 76,
      color: "from-pink-400 to-pink-600",
      description: "Graphic Design, UX/UI & 3D Animation"
    },
    {
      name: "Marketing",
      icon: "📱",
      courseCount: 54,
      color: "from-red-400 to-red-600",
      description: "Digital Marketing & Social Media"
    },
    {
      name: "Photography & Video",
      icon: "📸",
      courseCount: 43,
      color: "from-indigo-400 to-indigo-600",
      description: "Photography, Video Editing & Production"
    },
    {
      name: "Personal Development",
      icon: "🧠",
      courseCount: 62,
      color: "from-teal-400 to-teal-600",
      description: "Leadership, Productivity & Life Skills"
    }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Top Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our most popular course categories and find the perfect learning path for your goals
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/category/${category.name.toLowerCase().replace(/\\s+/g, '-').replace(/&/g, 'and')}`}
              className="group block"
            >
              <div className="relative bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-3 border border-gray-200 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${category.color}`}></div>
                {/* Hover Effect Overlay (behind content) */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-indigo-50 opacity-0 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none z-0"></div>

                {/* Category Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>

                {/* Category Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {category.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>

                {/* Course Count */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">
                    {category.courseCount} courses
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-indigo-50 opacity-50 group-hover:opacity-50 transition-opacity duration-300 mix-blend-multiply"></div>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Skills */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Popular Skills to Learn
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "React", "Python", "JavaScript", "Data Science", "Machine Learning",
              "AWS", "Digital Marketing", "Photoshop", "Excel", "Node.js",
              "Docker", "TypeScript", "SQL", "Blockchain", "AI"
            ].map((skill, index) => (
              <Link
                key={index}
                to={`/search?q=${skill}`}
                className="bg-white border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-colors"
              >
                {skill}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
