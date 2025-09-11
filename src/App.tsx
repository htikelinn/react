import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { isLoggedIn, isSiteOwner, isTeacher } from "./service/AuthService";
import Login from "./components/Login";
import { useState, type ReactElement } from "react";
import Register from "./components/Register";
import type { CourseDto } from "./dto/CourseDto";
import React from "react";
import CreateCourse from "./components/CreateCourse";
import DataEntry from "./components/DataEntry";
import CourseTable from "./components/CourseTable";
import CreateLessons from "./components/CreateLessons";
import CreateLessonTable from "./components/CreateLessonTable";
import Dashborard from "./components/Dashborard";
import CartView from "./components/CartView";

interface CartContextType {
  cartItems: CourseDto[];
  addToCart: (course: CourseDto) => void;
  removeFromCart: (course: CourseDto) => void;
  clearCart: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = React.createContext<CartContextType>({
  cartItems: [],
  addToCart: () => { },
  removeFromCart: () => { },
  clearCart: () => { },
});


export default function App() {
  const [cartItems, setCartItems] = useState<CourseDto[]>([]);
  const beLogin = isLoggedIn();
  const beTeacher = isTeacher();
  const beSiteAdmin = isSiteOwner();

  const addToCart = (item: CourseDto) => setCartItems([...cartItems, item]);
  const removeFromCart = (item: CourseDto) => setCartItems([...cartItems.filter((i) => i.courseId !== item.courseId)]);
  const clearCart = () => setCartItems([]);

  const cartContextValue: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart

  }

  const AuthenticatedRoute = ({ children }: { children: ReactElement }) => {
    if (!beLogin) return <Login />;
    return children;
  };
  return (
    <div>
      <CartContext.Provider value={cartContextValue}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/cart" element={
              <AuthenticatedRoute>
                 <CartView />
              </AuthenticatedRoute>
            } ></Route>
            <Route path="/" element={
              <AuthenticatedRoute>
                {(beSiteAdmin || beTeacher) ? <Dashborard /> : <Home />}
              </AuthenticatedRoute>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={
              <AuthenticatedRoute>
                {(beSiteAdmin || beTeacher) ? <Dashborard /> : <Home />}
              </AuthenticatedRoute>
            } >
              {beTeacher ? <Route path="create-course" element={<CreateCourse />} /> : ""}
              {beTeacher ? <Route path="data-entry" element={<DataEntry />} /> : ""}
              {beTeacher ? <Route path="course-table" element={<CourseTable />} /> : ""}
              {beTeacher ? <Route path="create-lessons/:id" element={<CreateLessons />} /> : ""}
              {beTeacher ? <Route path="list-course-lessons/:id" element={<CreateLessonTable />} /> : ""}
            </Route>
          </Routes>
        </BrowserRouter>
      </CartContext.Provider>
    </div>
  )
}
