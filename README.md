# Diagram Dashboard

A simple React dashboard that allows users to upload and view circuit diagrams and display a list of detected circuit components. The project demonstrates React fundamentals, component-based architecture, and responsive UI design.

---

## Features

* Upload diagram images (PNG / JPG)
* Preview uploaded diagram
* Zoom In / Zoom Out / Reset view
* Sidebar displaying circuit components
* Highlight selected component
* Responsive dashboard layout

---

## Tech Stack

* React (Functional Components)
* React Hooks (useState, useEffect)
* CSS for styling
* Optional libraries:

  * react-zoom-pan-pinch (for zoom functionality)
  * react-dropzone (for drag & drop upload)

---

## Project Structure

```
src
 ├── components
 │     ├── UploadBox.js
 │     ├── DiagramViewer.js
 │     └── ComponentList.js
 │
 ├── pages
 │     └── Dashboard.js
 │
 ├── services
 │     └── api.js
 │
 ├── App.js
 ├── index.js
 └── index.css
```

---

## Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/yourusername/diagram-dashboard.git
```

### 2. Navigate to project folder

```
cd diagram-dashboard
```

### 3. Install dependencies

```
npm install
```

### 4. Start development server

```
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## Usage

1. Upload a circuit diagram image.
2. The image will appear in the diagram viewer.
3. Use zoom controls to zoom in, zoom out, or reset the view.
4. The sidebar displays circuit components such as resistor, capacitor, diode, and transistor.

---

## Future Improvements

* Detect components automatically from diagrams
* Highlight components inside the diagram
* Add drag-and-drop upload functionality
* Improve UI with animations and icons

---

## Author

Developed as part of a frontend assessment project using React.
