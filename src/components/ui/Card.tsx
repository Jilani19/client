
import React from 'react';
export const Card = ({ children, title }: any) => (
  <div className="card shadow-sm rounded-md bg-white p-4">
    {title && <h3 className="text-lg font-medium mb-2">{title}</h3>}
    {children}
  </div>
);
