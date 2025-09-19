import React from 'react';

const Spinner = () => {
  return (
    <div className="w-full flex justify-center items-center py-10">
      <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
    </div>
  );
};

export default Spinner;
