import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ fullScreen }) => {
  const loaderCore = <Loader2 className="animate-spin text-green-600" size={40} />;
  
  if (fullScreen) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50/50">
        {loaderCore}
      </div>
    );
  }
  return <div className="flex justify-center p-4">{loaderCore}</div>;
};

export default Loader;
