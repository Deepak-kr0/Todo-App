import { MdDelete } from "react-icons/md";
function TodoItem({todoName, todoDate, onDeleteClick}) {

return  <div className="container mx-auto px-4">
    <div className="flex py-2 kg-row">
      <div className="w-1/2 text-lg font-medium">{todoName}</div>
      <div className="w-1/3 text-gray-600">{todoDate}</div>
      <div className="w-1/6 text-right">
        <button
          type="button"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-8 rounded kg-button"
          onClick={() => onDeleteClick(todoName)}
        >
         <MdDelete />
        </button>
      </div>
    </div>
  </div>
}
export default TodoItem;
