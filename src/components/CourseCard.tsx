import { Link } from "react-router-dom";
import type { CourseDto } from "../dto/CourseDto";
import { useContext, useState } from "react";
import { CartContext } from "../App";

interface CourseCardProps {
  course: CourseDto;
}

export default function CourseCard({ course }: CourseCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Generate random rating between 4.0-5.0 for demo purposes
  const rating = (4.0 + Math.random() * 1.0).toFixed(1);
  const reviewCount = Math.floor(Math.random() * 5000) + 100;
  const studentCount = Math.floor(Math.random() * 10000) + 500;
  
  // Generate random discount percentage
  const hasDiscount = Math.random() > 0.6;
  const discountPercent = hasDiscount ? Math.floor(Math.random() * 70) + 10 : 0;
  const originalPrice = course.fees;
  const discountedPrice = hasDiscount ? originalPrice * (100 - discountPercent) / 100 : originalPrice;

  // Best seller badge logic (random for demo)
  const isBestSeller = Math.random() > 0.7;
  
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };


  const { addToCart, cartItems} = useContext(CartContext);
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement add to cart functionality
    addToCart(course)

    console.log("Added to cart:", course.title);
  };

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200">
      {/* Course Image */}
      <div className="relative h-40 overflow-hidden bg-gray-200">
        {course.imageBase64 && !imageError ? (
          <img 
            src={`data:image/jpeg;base64,${course.imageBase64}`} 
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-purple-400 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">NovaLearn</span>
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
        >
          <svg 
            className={`h-4 w-4 ${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-600'}`} 
            fill={isWishlisted ? "currentColor" : "none"} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Best Seller Badge */}
        {isBestSeller && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 px-2 py-1 text-xs font-bold rounded">
            Bestseller
          </div>
        )}

        {/* Hover Preview */}
        <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className="bg-white text-purple-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Preview Course
          </button>
        </div>
      </div>

      {/* Course Content */}
      <Link to={`/course/${course.courseId}`} className="block p-4">
        <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-2 group-hover:text-purple-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-xs text-gray-600 mb-2 line-clamp-2">
          {course.description}
        </p>
        
        <p className="text-xs text-gray-500 mb-3">
          {course.teacherName}
        </p>
        
        {/* Rating */}
        <div className="flex items-center mb-3">
          <span className="text-yellow-600 font-bold text-sm mr-1">{rating}</span>
          <div className="flex text-yellow-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <span className="text-gray-500 text-xs">({reviewCount.toLocaleString()})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-gray-900">
              ${discountedPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-gray-500 text-sm line-through">
                  ${originalPrice.toFixed(2)}
                </span>
                <span className="text-green-600 text-xs font-semibold">
                  {discountPercent}% off
                </span>
              </>
            )}
          </div>
        </div>
        
        {/* Additional Info */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{studentCount.toLocaleString()} students</span>
          <span>{Math.floor(Math.random() * 20) + 5} hours</span>
        </div>
        
        {/* Course Level Badge */}
        <div className="mt-2">
          <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
            {['Beginner', 'Intermediate', 'Advanced'][Math.floor(Math.random() * 3)]}
          </span>
        </div>
      </Link>

      {/* Quick Add to Cart Button (Hover) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-t border-gray-100">
        <button
          onClick={handleAddToCart}
          className="w-full bg-purple-600 text-white font-semibold py-2 px-4 rounded hover:bg-purple-700 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
