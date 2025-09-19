

import Navbar from "./Components/navabr";

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./Pages/Home";
import About from "./Pages/About";
import Service from "./Pages/Services";
import Process from "./Pages/Process";
import Team from "./Pages/Team";
import Pricing from "./Pages/Pricing";
import Client from "./Pages/Client";
import Contact from "./Pages/Contact";
import FooterLight from "./Components/Footer";
function App() {
  return (
    <div>
   <BrowserRouter>
   <Navbar></Navbar>
   <Routes>

    <Route path='/'element={<Home></Home>}></Route>
    <Route path='/About'element={<About></About>}></Route>
    <Route path='/Services'element={<Service></Service>}></Route>
    <Route path='/Process'element={<Process></Process>}></Route>
    <Route path='/Team'element={<Team></Team>}></Route>
    <Route path='/Testimonials'element={<Client></Client>}></Route>
    <Route path='/Pricing'element={<Pricing></Pricing>}></Route>
    <Route path='/Contact'element={<Contact></Contact>}></Route>
   </Routes>
   <FooterLight></FooterLight>
   </BrowserRouter>
    </div>
  );
}

export default App;
