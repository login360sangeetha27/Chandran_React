// Single-line Component
// export default function HelloWorld() {
//   return <h1>This is the React Project</h1>;
// }


// Multi-line Component
function HelloWorld() {
  return (
    <div>
      <h1>This is the React Project</h1>
    </div>
  );
}

export default HelloWorld;

// react's working flow - Node,npm, virtual DOM,

// Introduction to React JS
// React JS (or just React)
// JavaScript library 
// Used for building user interfaces — especially single-page applications (SPA).
// It was created by Facebook and is now maintained by Meta and a huge developer community.


// React makes web development:
// Fast (updates only required parts of the UI)
// Reusable (components can be used many times)
// Organized (clean project structure)
// Scalable (Easy to manage with large applications)
// Example: Instead of refreshing the whole page, React updates only the changed element (like a cart count).


// How React Updates the UI (Working Flow)
// User Action → State Changes → Virtual DOM Updates → Compare With Old Virtual DOM → Update Only Changed Part in Real DOM

// User Action: Something happens (click, input, etc.).
// State Updates: React updates internal data (using useState).
// Virtual DOM Updates: React re-creates a light copy of UI in memory.
// Comparison (Diffing): React compares new Virtual DOM with the previous one.
// Real DOM Update: Only the changed part in the browser updates — not the whole page.

// This makes React fast and efficient.
// eg. Netflix, facebook, react js 



// How JSX Becomes Visible in Browser
// JSX Code → Vite/Babel Converts JSX → JavaScript → Browser Renders It

// JSX: Looks like HTML but written inside JavaScript.
// Vite & Babel: Convert JSX into normal JavaScript because browsers don't understand JSX.
// JavaScript Output: React uses that code to create elements.
// Rendered in Browser: Finally, UI appears on the screen.

// JSX is just a developer-friendly way to write UI — the browser only sees JavaScript.
// React updates only the necessary parts using Virtual DOM and converts JSX into JavaScript before rendering.


    //                 request--->
    // Browser --------------------------->    website server
    //         <---------------------------
    //         <----response(html page)


// Vite + React refers to using Vite as the build tool and development server for a React application. 

// React Project Setup (Vite)
// 1. Create a new folder(desktop)
// 2. Open the created folder using cmd prompt
// 3. Run Installation & select options
//      1. npm create vite@latest
//      2. proceed y
//      3. Project name - react_js_class
//      4. framework - React
//      5. working tool - javascript
//      6. vite version connection - no
//      7. npm modules to run react - yes (instalation process)
//      8. Open the link to confirm React is running.(chrome)


// Go inside project:
// 1. open created(desktop) folder using vs code
// 2. Inside src, create a new folder + new file (core-concepts - HelloWorld.jsx)


// Creating Your First Component
// 1. export and return html tag using a function in jsx file(HelloWorld.jsx)
// JSX looks like HTML but works inside JavaScript

// React Component Structure
// Components must return only one parent element.
// Component names always start with Capital Letter.

// function HelloWorld() {
//   return (
//     <div>
//       <h1>This is the React Project</h1>
//     </div>
//   );
// }

// export default HelloWorld;



// 4. Connect created jsx file with main.jsx file inside(<HelloWorld /> - function name)

// createRoot(document.getElementById('root')).render(
//   <StrictMode>

//     <HelloWorld />

//   </StrictMode>,
// )



// 5. open your file using terminal - chrome
// cd path
// npm run dev

// npm run dev is a script defined in the package.json file of a project. It is typically used to start a development server that watches for file changes and automatically reloads the application. This provides a seamless and efficient development experience.



// Flow of loading React Component:
// index.html (root div)
//         ↓
// main.jsx (React createRoot)
//         ↓
// App.jsx or HelloWorld.jsx
//         ↓
// Displayed in Browser


// Example Connection (Simplified)
// index.html
// <div id="root"></div>

// main.jsx
// import HelloWorld from "./core-concepts/HelloWorld.jsx";
// createRoot(document.getElementById("root")).render(<HelloWorld />);



// React is used to build modern, fast, dynamic web applications
// Everything in React is built using components
// React updates the webpage using a Virtual DOM
// JSX is used to write UI inside JavaScript
// Development becomes organized, reusable, and faster



// html tags return using functions - function component 