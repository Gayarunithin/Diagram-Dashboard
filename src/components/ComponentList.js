import React from "react";

function ComponentList({components}){

  return(
    <div className="sidebar">
      <h3>Components</h3>

      {components.map((c)=>(
        <div key={c.id} className="component-item">
          {c.name}
        </div>
      ))}

    </div>
  )
}

export default ComponentList;