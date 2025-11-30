import { useState } from "react";
import List from "./List";

export default function TodoList() {
  const [itemsList, setItemsList] = useState([]);
  const [text, setText] = useState("");

  const createNewTask = (e) => {
    if (e.key === "Enter" && text.trim() !== "") {
      setItemsList([...itemsList, { id: Date.now(), title: text ,status:false}]);
      setText("");
    }
  };
  const deleteItemBtn = (id) => {
    setItemsList(itemsList.filter((item) => item.id !== id));
    };
    
    const statusChange = (id) => {
        setItemsList(itemsList.map((item) =>
            item.id === id
                ? { ...item, status: !item.status }
                : item
        ));
    };

  return (
    <div className="w-1/3  bg-white shadow rounded">
      <div className="mx-5 my-10 flex flex-col gap-y-5">
        <div className="text-purple-600 text-4xl font-bold">TO DO APP</div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyUp={createNewTask}
          className="w-full p-4 border border-gray-300 rounded outline-0"
          type="text"
          placeholder="What needs to be done today?"
        />
              <List itemsList={itemsList} deleteItemBtn={deleteItemBtn} statusChange={statusChange} />
      </div>
    </div>
  );
}
