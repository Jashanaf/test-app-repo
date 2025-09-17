import { trackSelfDescribingEvent } from "@snowplow/browser-tracker";
import { useState } from "react";
// import { createJashanaTest2, trackJashanaTest2 } from "../snowtype/snowplow";

interface Props {
  items: string[];
  heading: string;
}

function ListGroup({ items, heading }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              trackSelfDescribingEvent({
                event: {
                  schema:
                    "iglu:com.jashana_test2.event/jashana-test2/jsonschema/2-0-0",
                  data: {
                    item_selected: { item },
                    item_id: { index },
                  },
                },
              });
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;

