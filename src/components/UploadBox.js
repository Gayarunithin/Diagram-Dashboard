import React from "react";

function UploadBox({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if(file){
      const url = URL.createObjectURL(file);

      setImage({
        url:url,
        name:file.name
      });
    }
  };

  return (
    <div className="upload-box">
      <input type="file" onChange={handleUpload}/>
      <p>Drag & Drop Diagram Image or Click to Upload</p>
    </div>
  );
}

export default UploadBox;