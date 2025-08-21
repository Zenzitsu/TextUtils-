import Navbar from './components/nav';
import Text from './components/converter';
import React, { useState } from "react";
export default function App(){
   const [darkMode, setDarkMode] = useState(false);
   if(darkMode){
    document.body.style = 'background: #2B2E4A;';
   }
   else{
     document.body.style = 'background: white;';
   }
  return(
    <> <Navbar tot="textutils" darkMode={darkMode} setDarkMode={setDarkMode}/>
    <br/>
    <Text darkMode={darkMode}/>
    </>
   );
}



