
import React from 'react';
export const Badge = ({ label, status = 'default' }: any) => (
  <span className={`badge badge-${status}`}>{label}</span>
);
