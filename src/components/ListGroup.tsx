import { useState } from "react";

interface Props {
    items: string[];
    heading: string;  
}

function ListGroup({items, heading}:Props) {
   
    // items = [];  
    const [selectedIndex,setSelectedIndex] = useState(-1);
    return (
        <>
    <h1> {heading} </h1>
    { items.length === 0 && <p>List is Empty!!!!</p>}
    <ol className="list-group list-group-numbered">
        {items.map((item,index) => ( <li className={selectedIndex === index ?"list-group-item active":"list-group-item"} 
        key = {item} onClick={() => {console.log("Clicked "+item+" "+index); 
            setSelectedIndex(index); setTimeout(()=> {setSelectedIndex(-1);},1000); }}>{item}</li> ))}
    </ol>
</>
);
}
export default ListGroup;