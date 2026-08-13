import { Route, Routes } from "react-router-dom";
import Nav from "./components/navbar.jsx";
import Pasteeditor from "./components/pasteeditor.jsx";
import Pastelist from "./components/pastelist.jsx";
import Pasteview from "./components/pasteview.jsx";
import { Toaster } from "react-hot-toast";
import { useContext } from "react";
import {AuthContext} from "./context/authContext.jsx";
import Login from "./components/login.jsx";
import { Navigate } from "react-router-dom";
import Register from "./components/register.jsx"

const App = () => {

  const {user,setUser}=useContext(AuthContext)

  return (
    <div className="flex flex-col items-center font-stretch-115% no-scroll page">
      <Nav />
      <Toaster
        
        position="top-center"
        toastOptions={{
          duration:800,
          style: {
            background: "#000",
            color: "#fff",
            borderRadius: "12px",
            border: "1px solid #333",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#000",
            },
          },
        }}
      />
      <Routes>
         <Route
          path="/"
          element={user ? <Pasteeditor /> : <Navigate to="/login" />}
        />

        <Route
          path="/pastes"
          element={user ? <Pastelist /> : <Navigate to="/login" />}
        />

        <Route
          path="/pastes/:id"
          element={user ? <Pasteview /> : <Navigate to="/login" />}
        />

        <Route
          path="/:id"
          element={user ? <Pasteeditor /> : <Navigate to="/login" />}
        />
        <Route path="/register"
        element={user? <Navigate to="/"/> : <Register/>}/>

        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
      </Routes>
    </div>
  );
};

export default App;
