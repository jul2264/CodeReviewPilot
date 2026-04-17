import React from 'react';
import Sidebar from './Sidebar';
import { cn } from '../../utils/cn';

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-surface selection:bg-primary/30 antialiased">
      {/* Sidebar background and blur is handled inside the Sidebar component */}
      <Sidebar />
      <main className="flex-1 max-w-[1600px] mx-auto p-12 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
