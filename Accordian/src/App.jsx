// import Accordian from "./components/Accordian"
// import { useState } from "react";
// function App() {
//   const [open,setOpen]=useState(null); 
//     // const showItemList=()=>{
//     //   setOpen(!open)
//     // }
//   return (
//     <>
//       <div className="mt-2 ml-3">
//         <h1 className='font-bold border-grey-500 mt-5 ml-4'>Filter Options</h1>
//         {
//           ["Brands","Mens","Gender","Kids"].map((title,index)=>(
//             <Accordian 
//               key={index} 
//               title={title} 
//               open={index===open ? true:false}
//               setOpen={()=>setOpen(index)}
//               />
//             ))
//         }
//       </div>
//     </>
//   )
// }

// export default App

//gpt
import { useState } from "react";
import Accordian from "./components/Accordian";

function App() {
  const [openIndex, setOpenIndex] = useState(null);

  const sections = ["Brands", "Mens", "Gender", "Kids"];

  const handleToggle = (index) => {
    if (openIndex === index) {
      // If this accordion is already open → close it
      setOpenIndex(null);
    } else {
      // Otherwise, open this accordion
      setOpenIndex(index);
    }
  };

  return (
    <div className="mt-2 ml-3">
      <h1 className="font-bold mt-5 ml-4">Filter Options</h1>

      {sections.map((title, index) => (
        <Accordian
          key={index}
          title={title}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}

export default App;

