import { useColorModeValue } from "@chakra-ui/react";
import { useState } from "react";

interface Props{
    onSelectSortOrder:(selectedSort: string) => void;
    sortOrder:string
}


export const SortSelector = ({onSelectSortOrder,sortOrder}:Props) => {
    const sortOrders =[
        {value:'',label:'Relevence'},
        {value:'-added',label:'Date added'},
        {value:'name',label:'Name'},
        {value:'-released',label:'Release Date'},
        {value:'-metacritic',label:'Popularity'},
        {value:'-rating',label:'Avg Rating'},
    ]
    // const {data, error} = useSorts();
    const [open, setOpen] = useState(false);
  // Colors that change with light/dark mode
    const bgColor = useColorModeValue("#fff", "#111"); // light: white, dark: gray.800
    const textColor = useColorModeValue("#000", "#fff"); // light: black, dark: white
    const borderColor = useColorModeValue("#ccc", "#ccc");
    const hoverBgColor = useColorModeValue("#f0f0f0", "#6c6c6c");

  const currentSortOrder = sortOrders.find(order => order.value === sortOrder)

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          padding: "8px 12px",
          fontSize: "14px",
          cursor: "pointer",
          border: `1px solid ${borderColor}`,
          borderRadius: "4px",
          background: bgColor,
          color: textColor,
        }}
      >
        Order by:  {currentSortOrder?.label || 'Relevence'}  ▾
      </button>

      {open && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            listStyle: "none",
            padding: 0,
            margin: 0,
            border: `1px solid ${borderColor}`,
            borderRadius: "4px",
            background: bgColor,
            width: "200px",
            zIndex: 1000,
          }}
        >
          {sortOrders && sortOrders.length > 0 ? (
            sortOrders.map((sort) => (
              <li
                key={sort.value}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderBottom: `1px solid ${borderColor}`,
                  color: textColor,
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLLIElement).style.backgroundColor = hoverBgColor)
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLLIElement).style.backgroundColor = bgColor)
                }
                onClick={() => {
                  console.log("Selected:", sort.value);
                  setOpen(false);
                  onSelectSortOrder(sort.value);
                }}
              >
                {sort.label}
              </li>
            ))
          ) : 
          (<li style={{ padding: "8px 12px", color: textColor }}>Loading...</li>)
          }
         
        </ul>
      )}
    </div>
  );
}

export default SortSelector
