import { TransformWrapper, TransformComponent } 
from "react-zoom-pan-pinch";

export default function DiagramViewer({ image }) {

  if (!image)
    return (
      <div className="bg-white p-10 text-center rounded">
        Upload a diagram to view
      </div>
    );

  return (
    <div className="bg-white p-4 rounded shadow">

      <TransformWrapper>

        {({ zoomIn, zoomOut, resetTransform }) => (

          <>
            <div className="mb-3 space-x-2">

              <button
                onClick={() => zoomIn()}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Zoom In
              </button>

              <button
                onClick={() => zoomOut()}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Zoom Out
              </button>

              <button
                onClick={() => resetTransform()}
                className="px-3 py-1 bg-gray-500 text-white rounded"
              >
                Reset
              </button>

            </div>

            <TransformComponent>

              <img
                src={image.url}
                alt="diagram"
                className="max-w-full"
              />

            </TransformComponent>

            <p className="mt-3 text-sm text-gray-500">
              {image.name}
            </p>

          </>
        )}

      </TransformWrapper>

    </div>
  );
}