import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Bookmarks from "@/pages/Bookmarks";
import Explore from "@/pages/Explore";
import FollowList from "@/pages/FollowList";
import Home from "@/pages/Home";
import PostDetail from "@/pages/PostDetail";
import Profile from "@/pages/Profile";
import TagPage from "@/pages/TagPage";
import UserProfile from "@/pages/UserProfile";
import GuestRoute from "@/router/GuestRoute";
import ProtectedRoute from "@/router/ProtectedRoute";

export const router = createBrowserRouter([
  {
    element: (
      <GuestRoute>
        <AuthLayout />
      </GuestRoute>
    ),
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <Home /> },
      { path: "/explore", element: <Explore /> },
      { path: "/bookmarks", element: <Bookmarks /> },
      { path: "/profile", element: <Profile /> },
      { path: "/profile/:tab", element: <FollowList /> },
      { path: "/users/:handle", element: <UserProfile /> },
      { path: "/users/:handle/:tab", element: <FollowList /> },
      { path: "/tags/:tag", element: <TagPage /> },
      { path: "/posts/:id", element: <PostDetail /> },
    ],
  },
]);
