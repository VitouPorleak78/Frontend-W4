import React from 'react';
function Time() {
  // Q2 - Display only the time (not date + time) [cite: 109, 111]
  const currentTime = new Date().toLocaleTimeString(); 
  
  return (
      <span>{currentTime}</span>
  );
}
export default Time;