// File Purpose: Top-level route composition and app shell wiring.
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import ResumeBuilder from "./pages/ResumeBuilder";
import Preview from "./pages/Preview";
import Login from "./pages/Login";
import VerifyEmail from "./pages/VerifyEmail";
import api from "./configs/api";
import { useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";
import { login, setLoading } from "./app/features/authSlice.js";
import toast, { Toaster } from "react-hot-toast";
import { useAuth0 } from "@auth0/auth0-react";

const App = () => {
  const dispatch = useDispatch();

  const {
    isLoading: auth0Loading,
    isAuthenticated,
    error: auth0Error,
    getAccessTokenSilently,
  } = useAuth0();

  const restoreSession = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const { data } = await api.get("/api/users/data", {
          headers: { Authorization: `Bearer ${token}` },
        });
        dispatch(login({ token, user: data.user }));
        return;
      } catch (error) {
        console.log(error.message);
        // Keep the token on network/server errors; drop it only if rejected
        if (error.response?.status !== 401) return;
        localStorage.removeItem("token");
      }
    }

    if (!isAuthenticated) return;

    // Signed in with Auth0: exchange its token for the app's own JWT
    try {
      const auth0Token = await getAccessTokenSilently();
      const { data } = await api.post("/api/users/auth0", null, {
        headers: { Authorization: `Bearer ${auth0Token}` },
      });
      localStorage.setItem("token", data.token);
      dispatch(login(data));
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message || "Google login failed"
      );
    }
  }, [dispatch, getAccessTokenSilently, isAuthenticated]);

  useEffect(() => {
    // Wait until Auth0 has processed any login redirect
    if (auth0Loading) return;
    restoreSession().finally(() => dispatch(setLoading(false)));
  }, [auth0Loading, restoreSession, dispatch]);

  useEffect(() => {
    if (auth0Error) toast.error(auth0Error.message);
  }, [auth0Error]);

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder/:resumeId" element={<ResumeBuilder />} />
        </Route>
        <Route path="view/:resumeId" element={<Preview />} />
        <Route path="login" element={<Login />} />
        <Route path="verify-email" element={<VerifyEmail />} />
      </Routes>
    </>
  );
};

export default App;