import React, {useState} from 'react'
// import './App.css'
export default function TextUtils(props) {
  //this is the function helps in writing the text in textarea
  const handleChange = (event) => {
    setText(event.target.value);
  };

  //convert the text into uppercase
  const convertUpper=()=>{
    let newText=text.toUpperCase();
    setText(newText);
  }
  //convert the text into lower case
  const convertLower=()=>{
    let newText=text.toLowerCase()
    setText(newText);
  }

  const RemoveSpace=()=>{
    let newText=text.replace(/\s+/g, ' ').trim()
    setText(newText);
  }
  const clearText=()=>{
    setText('');
  }

  const[text,setText]=useState('');


  const wordCount = text.trim() === "" ? 0 : text.trim().split(/,\s+/).length;

  const countSentences = (text) => {
    if(text.trim()==="") return 0;
    return text.split(/[.?!]/g).filter(Boolean).length;
  };

    return (

    <div className="d-flex justify-content-center">
      <div>
        <textarea
          className="form-control"
          id="floatingTextarea2"
          value={text}
          onChange={handleChange}
         style={{
        ...props.darkMode
      ? { backgroundColor: "#3B3F68", color: "#E4E6EB" }
      : { backgroundColor: "white", color: "black" }, height: "200px",
    width:"1350px"
      }}
        ></textarea>
        <label htmlFor="floatingTextarea2"></label>
        <br/>
        <button type="button" className="btn btn-primary" onClick={convertUpper}>convertToUppercase</button>
        <button type="button" className="btn btn-primary mx-3" onClick={convertLower}>convertToLowercase</button>
        <button type="button" className="btn btn-primary " onClick={RemoveSpace}>RemoveExtraSpace</button>
        <button type="button" className="btn btn-primary mx-3 " onClick={clearText}>Clear</button>
        <br/>

        {/* //Textdetails */}
        <h3 className="textdetails" style={{ color: props.darkMode ? "white" : "black" }}
        >your text details:</h3>
        <p style={{display:"inline", marginRight:"15px",color: props.darkMode ? "white" : "black"}}>Characters:{text.length}</p>
        <p style={{display:"inline",marginRight:"15px",color: props.darkMode ? "white" : "black"}}>Words:{wordCount}</p>
        <p style={{display:"inline",color: props.darkMode ? "white" : "black"}}>Sentences:{countSentences(text)}</p>

      </div>

     
    </div> 

  
  );
}

