import React from 'react';
import '../styles/Splitter.css';

/**
 * Splitter Component
 * 
 * Based on JSON specification:
 * - ID: 1:16568
 * - Size: 385x8px
 * - Background: #eff6ff
 * - Corner radius: 8px
 * - Padding: [477, 0, 91, 1340] (top, right, bottom, left)
 */
const Splitter = ({ 
  width = 385,
  height = 8,
  className = '',
  style = {},
  ...props 
}) => {
  return (
    <div 
      className={`splitter ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        ...style
      }}
      {...props}
    />
  );
};

export default Splitter;
