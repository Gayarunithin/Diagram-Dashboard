import { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

export default function Dashboard() {

  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setComponents(getComponents());
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Diagram Dashboard
      </h1>

      <UploadBox setImage={setImage} />

      <div className="grid md:grid-cols-3 gap-6 mt-6">

        <div className="md:col-span-2">
          <DiagramViewer image={image} />
        </div>

        <ComponentList
          components={components}
          selected={selected}
          setSelected={setSelected}
        />

      </div>

    </div>
  );
}