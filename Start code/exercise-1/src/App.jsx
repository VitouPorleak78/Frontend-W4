import React from 'react';

// 1. Create the Header component (as requested in the exercise)
function Header() {
  return (
    <header className="block">
      <h2>WELCOME TO THIS COURSE!</h2>
    </header>
  );
}

// 2. The main App component
function App() {
  return (
    <div id="app">
      {/* Task: Use the new Header component */}
      <Header />

      {/* Task: Keep the body content in the App component */}
      <main className="block">
        <p>
          React (also known as React.js or ReactJS) is a free and open-source front-end 
          JavaScript library for building user interfaces based on components. 
          It is maintained by Meta (formerly Facebook) and a community of individual 
          developers and companies.
        </p>
        <p>
          React can be used to develop single-page, mobile, or server-rendered applications 
          with frameworks like Next.js. Because React is only concerned with the user interface 
          and rendering components to the DOM, React applications often rely on libraries for 
          routing and other client-side functionality.
        </p>
        <p>
          You can find the React doc at <a href="https://react.dev/">https://react.dev/</a>
        </p>
      </main>
    </div>
  );
}

export default App;