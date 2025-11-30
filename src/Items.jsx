import { useState } from "react";
import EditBtnIcon from "./EditBtnIcon";
import DeleteBtnIcon from "./DeleteBtnIcon";

export default function Items({ item, deleteItemBtn, statusChange }) {
  const [editMod, setEditMode] = useState(false);
  const [textEditValue, setTextEditValue] = useState(item.title);

  return (
    <div
      key={item.id}
      className="flex m-1 py-2 gap-x-2 border-b  border-gray-300 ">
      {editMod ? (
        <div className="flex justify-between w-full">
          <input
            className="mr-auto"
            type="text"
            value={textEditValue}
            onChange={(e) => {
              setTextEditValue(e.target.value);
            }}
          />
          <DeleteBtnIcon onClick={() => setEditMode(false)} />
        </div>
      ) : (
        <div className="flex  w-full">
          <input
            type="checkbox"
            checked={item.status}
            id={`check-${item.id}`}
            onChange={() => statusChange(item.id)}
          />
          <label
            className={`${
              item.status ? "line-through" : ""
            } mr-auto text-gray-600`}
            htmlFor={`check-${item.id}`}>
            {textEditValue}
          </label>
          <EditBtnIcon onClick={() => setEditMode(true)} />
          <DeleteBtnIcon onClick={() => deleteItemBtn(item.id)} />
        </div>
      )}
    </div>
  );
}
