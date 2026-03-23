import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
// import './App.css'

// import BMW from './companents/BMW';
// import Audi from './companents/Audi';
// import Porshe from './companents/Porshe';
// import Porshe from './companents/Porshe';
// import Tayota from './companents/Tayota';
// import  


const BMW = lazy(() => import("./companents/BMW"))
const Audi = lazy(() => import("./companents/Audi"))
const Porshe = lazy(() => import("./companents/Porshe"))
const Tayota = lazy(() => import("./companents/Tayota"))


function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route path='/BMW' element={<BMW/>}/>
        <Route path='/Audi' element={<Audi/>}/>
        <Route path='/Porshe' element={<Porshe/>}/>
        <Route path='/Tayota' element={<Tayota/>}/>
      </Routes>


     <ul style={{listStyle:'none'}}>
      <li><Link to='/BMW'>page BMW</Link> </li>
        <li><Link to='/Tayota'>page Tayota</Link> </li>
          <li><Link to='/Audi'>page Audi</Link> </li>
            <li><Link to='/Porshe'>page Porshe</Link> </li>
     </ul>

    </div>
    </BrowserRouter>
  );
};

export default App;
