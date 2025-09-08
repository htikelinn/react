import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { isLoggedIn, isSiteOwner, isTeacher } from "./service/AuthSrevice";
import Login from "./components/Login";
import { createContext, useState, type ReactElement } from "react";
import Register from "./components/Register";
import Dashborard from "./components/Dashborard";
import CreateCourse from "./components/CreateCourse";
import DataEntry from "./components/DataEntry";
import CourseTable from "./components/CourseTable";
import CreateLessons from "./components/CreateLessons";
import CourseLessonTable from "./components/CourseLessonsTable";
import CourseLessonsTable from "./components/CourseLessonsTable";
import type { CourseDto } from "./dto/CourseDto";


interface CartContextType{
   cartItems: CourseDto[],
   addToCart : (item:CourseDto) => void,
   removeFromCart: (item:CourseDto) => void,
   clearCart: () => void
}

export const CartContext = createContext<CartContextType>({
   cartItems: [],
   addToCart: () => {},
   removeFromCart: () => {},
   clearCart: () => {}
});


export default function App() {
  const[cartItems, setCartItems] = useState<CourseDto[]>([]);
  const beLogin = isLoggedIn();
  const beTeacher = isTeacher();
  const beSiteAdmin = isSiteOwner();

  const addToCart = (item:CourseDto) => setCartItems([...cartItems, item]);
  const removeFromCart = (item:CourseDto) => setCartItems([...cartItems.filter((i) => i.courseId !== item.courseId)]);
  const clearCart = () => setCartItems([]);

  const cartContextValue : CartContextType = {
   cartItems,
   addToCart,
   removeFromCart,
   clearCart  

  }

  const AuthenticatedRoute = ({ children }: { children: ReactElement }) => {
     if(!beLogin) return <Login />;
     return children;
  };
  return (
    <div>
      <CartContext.Provider value={cartContextValue}>
       <BrowserRouter>
        <Navbar />
        <Routes>
           <Route path="/" element={
            <AuthenticatedRoute>
            {(beSiteAdmin  beTeacher)? <Dashborard />:<Home />}
            </AuthenticatedRoute>
         } />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
           <Route path="/dashboard" element={
            <AuthenticatedRoute>
            {(beSiteAdmin  beTeacher)? <Dashborard />:<Home />}
            </AuthenticatedRoute>
           } >
            { beTeacher ? <Route path="create-course" element={<CreateCourse />} /> : "" }
            { beTeacher ? <Route path="data-entry" element={<DataEntry />} /> : "" }
            { beTeacher ? <Route path="course-table" element={<CourseTable />} /> : "" }
            { beTeacher ? <Route path="create-lessons/:id" element={<CreateLessons />} /> : "" }
            { beTeacher ? <Route path="list-course-lessons/:id" element={<CourseLessonsTable />} /> : "" }
            </Route>
        </Routes>
       </BrowserRouter>
       </CartContext.Provider>
    </div>
  )
}