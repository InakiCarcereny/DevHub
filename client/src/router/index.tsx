import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Bookmarks from "@/pages/Bookmarks";
import Explore from "@/pages/Explore";
import FollowList from "@/pages/FollowList";
import Home from "@/pages/Home";
import Landing from "@/pages/Landing";
import PostComments from "@/pages/PostComments";
import PostDetail from "@/pages/PostDetail";
import Profile from "@/pages/Profile";
import TagPage from "@/pages/TagPage";
import UserProfile from "@/pages/UserProfile";
import GuestRoute from "@/router/GuestRoute";
import ProtectedRoute from "@/router/ProtectedRoute";
import ExploreTags from "@/pages/ExploreTags";
import ExploreUsers from "@/pages/ExploreUsers";

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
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
      { path: "/home", element: <Home /> },
      { path: "/explore", element: <Explore /> },
      { path: "/explore/users", element: <ExploreUsers /> },
      { path: "/explore/tags", element: <ExploreTags /> },
      { path: "/bookmarks", element: <Bookmarks /> },
      { path: "/posts/:id/comments", element: <PostComments /> },
      { path: "/profile", element: <Profile /> },
      { path: "/profile/:tab", element: <FollowList /> },
      { path: "/users/:handle", element: <UserProfile /> },
      { path: "/users/:handle/:tab", element: <FollowList /> },
      { path: "/tags/:tag", element: <TagPage /> },
      { path: "/posts/:id", element: <PostDetail /> },
    ],
  },
]);
