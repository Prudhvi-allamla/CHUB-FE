import Body from "./components/Body";
import Navbar from "./components/Navbar"
import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login";
import { store } from "./utils/store"
import { Provider } from 'react-redux'
import Feed from "./pages/Feed";
import Requests from "./pages/Requests";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Connections from "./pages/Connections";


function App() {




  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes >
          <Route path ="/signup" element={<Signup/>}> </Route>
         
          <Route path="/" element={<Body />}>
           <Route path="/login" element={<Login />}></Route>
           <Route path ="/requests" element={<Requests/>}> </Route>
           <Route path="/profile" element={<Profile />}></Route>
           <Route path="/connections" element={<Connections/>}></Route>

           
          
            <Route path="/" element={<Feed/>}></Route>
            

          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>

  )
}

export default App
