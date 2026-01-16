import React, { useState } from "react";

export default function Textforms(props) {
  const handleUpClick = () => {
    console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase","success");
  };
  const handleLoClick = () => {
    console.log("Lowercase was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercase","success");
  };
  const handleCapitalizeWords = () => {
    if (!text) return;

    let newText = text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    setText(newText);
    props.showAlert("Converted to first latter all the words","success");
  };

  const handleCopy = () => {
      navigator.clipboard.writeText(text);
      props.showAlert("Copy the all in the textbox ","success");
    }

  const handleRemoveSpaces = () => {
    let newText = text.replace(/\s+/g, " ").trim();
    setText(newText);
    props.showAlert("Remove the extra spaces","success");
  };

  const handleOnChange = (event) => {
    // console.log("on change");
    setText(event.target.value);
  };
  const [text, setText] = useState(" ");
  // setText("New text")
  return (
    <>
      <div className="container" style={{color : props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.hading} </h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            
            style = {{backgroundColor : props.mode==='dark'?'grey':'white', color : props.mode==='dark'?'white':'#042743'}}
            id="myBox"
            rows="8"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-1 my-2" onClick={handleUpClick}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-1 my-2" onClick={handleLoClick}>
          Convert to Lowercase
        </button>
        <button
          className="btn btn-primary mx-1 my-2"
          onClick={handleCapitalizeWords}
        >
          Capitalize Each Word
        </button>

        <button
          className="btn btn-primary mx-1 my-2"
          onClick={handleCopy}
        >
          Copy text
        </button>

        <button
          className="btn btn-primary mx-1 my-2"
          onClick={handleRemoveSpaces}
        >
          Remove Extra Spaces
        </button>
      </div>
      <div className="container my-3" style={{color : props.mode==='dark'?'white':'#042743'}}>
        <h2>Your text summary</h2>
        <p>
          {text.split(" ").length} words and {text.length} characters
        </p>
        <p>{0.008 * text.split(" ").length} Minutes read </p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
      </div>
    </>
  );
}
