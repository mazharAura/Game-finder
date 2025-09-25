import { useColorModeValue } from "@chakra-ui/react";
import { useState } from "react";




export const SortSelector = () => {
    const [open, setOpen] = useState(false);
  // Colors that change with light/dark mode
  const bgColor = useColorModeValue("#fff", "#1A202C"); // light: white, dark: gray.800
  const textColor = useColorModeValue("#000", "#fff"); // light: black, dark: white
  const borderColor = useColorModeValue("#ccc", "#2D3748");
  const hoverBgColor = useColorModeValue("#f0f0f0", "#2A4365");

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
        Order by: Relevence ▾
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
          {/* {data && data.length > 0 ? (
            data.map((platform) => (
              <li
                key={platform.id}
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
                  console.log("Selected:", platform.name);
                  setOpen(false);
                  onSelectPlatform(platform);
                }}
              >
                {platform.name}
              </li>
            ))
          ) : 
          (<li style={{ padding: "8px 12px", color: textColor }}>Loading...</li>)
          } */}
          <li style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderBottom: `1px solid ${borderColor}`,
                  color: textColor,
                }}>Item 1</li>
          <li style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderBottom: `1px solid ${borderColor}`,
                  color: textColor,
                }}>Item 1</li>
          <li style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderBottom: `1px solid ${borderColor}`,
                  color: textColor,
                }}>Item 3</li>
          <li style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  borderBottom: `1px solid ${borderColor}`,
                  color: textColor,
                }}>Item 4</li>
        </ul>
      )}
    </div>
  );
}

export default SortSelector
