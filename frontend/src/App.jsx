import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./components/common/Home";
import Login from "./components/common/Login";
import Register from "./components/common/Register";
import ForgotPassword from "./components/common/ForgotPassword";
import { createContext, useEffect, useState } from "react";
import UserHome from "./components/common/UserHome";
import About from "./components/common/About";
import Footer from "./components/common/Footer";
import AllUsers from "./components/admin/AllUsers";
import AllBlogs from "./components/admin/AllBlogs";
import HomeUser from "./components/user/Home";
import PostBlog from "./components/user/PostBlog";
import MyBlogs from "./components/user/MyBlogs";

export const UserContext = createContext();

function App() {
  const [userData, setUserData] = useState();
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const getData = async () => {
    try {
      const user = await JSON.parse(localStorage.getItem("user"));
      if (user && user !== undefined) {
        setUserData(user);
        setUserLoggedIn(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const ProtectedRoute = ({ children, requiredRole = null }) => {
    if (!userLoggedIn) {
      return <Navigate to="/login" replace />;
    }

    if (requiredRole && userData?.type !== requiredRole) {
      return <Navigate to="/" replace />;
    }

    return children;
  };

  return (
    <UserContext.Provider value={{ userData, userLoggedIn, setUserData, setUserLoggedIn }}>
      <div className="App">
        <Router>
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/login"
                element={
                  userLoggedIn ?
                    (userData?.type === 'admin' ?
                      <Navigate to="/admin/users" replace /> :
                      <Navigate to="/user/home" replace />) :
                    <Login />
                }
              />
              <Route path="/register" element={<Register />} />
              <Route path="/forgotpassword" element={<ForgotPassword />} />

              <Route path="/user" element={
                <ProtectedRoute>
                  <UserHome />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="home" replace />} />
                <Route path="home" element={<HomeUser />} />
                <Route path="post" element={<PostBlog />} />
                <Route path="blogs" element={<MyBlogs />} />
              </Route>

              <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
                  <UserHome />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="users" replace />} />
                <Route path="users" element={<AllUsers />} />
                <Route path="blogs" element={<AllBlogs />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </Router>
      </div>
    </UserContext.Provider>
  );
}

export default App;
