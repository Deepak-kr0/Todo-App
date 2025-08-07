import { useState } from "react";
import { IoBagAddSharp } from "react-icons/io5";

function AddTodo({onNewItem}) {
const [todoName, setTodoName] = useState("");
const [dueDate, setDueDate] = useState("");


const handleNameChange = (event) => {
setTodoName(event.target.value);

}
const handleDateChange = (event) => {
  setDueDate(event.target.value);
}

const handleAtButtonClick =() => {
onNewItem(todoName,dueDate);
setDueDate("");
setTodoName(""); 
}

  return (
<div className="container mx-auto px-4">
    <div className="flex py-2 kg-row">
      <div className="w-1/2 text-lg font-medium"><input
            type="text"
            placeholder="Enter Todo Here"
            className="border border-gray-300 rounded px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-green-500 " 
            value={todoName}
            onChange={handleNameChange}
          /></div>
      <div className="w-1/3 text-gray-600"><input
            type="date"
            className="border border-gray-300 rounded px-4 py-2 w-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={dueDate}
            onChange={handleDateChange} 
          /></div>
      <div className="w-1/6 text-right">
        <button className="bg-green-600 text-white hover:bg-green-700 font-semibold px-9 py-3 rounded kg-button"
        onClick={handleAtButtonClick}>
            <IoBagAddSharp />
          </button>
      </div>
    </div>
  </div> 
  );
}

export default AddTodo;


//ye phele app.jsm me tha 