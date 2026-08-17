import Body from "./Body.tsx"
import Login from "./login.tsx"
import Profile from "./Profile.tsx"
import { BrowserRouter, Route, Routes } from "react-router-dom"
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Body></Body>}>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route path="/profile" element={<Profile></Profile>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
