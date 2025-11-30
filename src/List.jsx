import Items from "./Items";

export default function List({ itemsList, deleteItemBtn, statusChange }) {


  return itemsList.map((item,index) => (
    <Items key={item.id} item={item} deleteItemBtn={deleteItemBtn} statusChange={statusChange} />
  ));
}
