import React from 'react';
import ValentineProject from './components/ValentineProject';
import FloatingHearts from './components/FloatingHearts';

function App() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <FloatingHearts />
      <ValentineProject />
    </div>
  );
}

export default App;