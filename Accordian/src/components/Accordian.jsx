import React from "react";
import Listitem from "./Listitem";

const Accordian = ({ title, isOpen, onToggle }) => {
  return (
    <div className="shadow-md border-gray-300 w-64 mb-2">
      {/* Header part with title and button */}
      <div className="flex justify-between px-2 py-2">
        <h4>{title}</h4>
        <button
          onClick={onToggle}
          className="bg-black text-white px-2 rounded-md"
        >
          {isOpen ? "Hide" : "Show"}
        </button>
      </div>

      {/* Show the list only if isOpen is true */}
      {isOpen && <Listitem />}
    </div>
  );
};

export default Accordian;



// import React, { useState } from 'react'
// import Listitem from './Listitem'
// const Accordian = ({title,open,setOpen}) => {
//   // const [open,setOpen]=useState(false);
//   const showItemList=()=>{
//     setOpen()
//   }
//   return (
//     <div className='shadow-md border-gray-300 w-64'>
//       <div className='flex justify-between w-64 px-2 py-2'>
//         <h4 className=''>{title}</h4>
//         <button onClick={showItemList} className='bg-black text-white px-2 rounded-md'>Show</button>
//       </div>
//       {open && <Listitem/>}
      
//     </div>
//   )
// }

// export default Accordian
