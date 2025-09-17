// import { trackSelfDescribingEvent } from "@snowplow/browser-tracker";
import { createEntityButton, trackJashanaTest1 } from "../snowtype/snowplow";

function Button() {
  return (
    <>
      <button
        type="button"
        className="btn btn-outline-dark"
        onClick={() =>
          trackJashanaTest1({
            name: "submit",
            size: "small",
            context: [
              createEntityButton({
                section: "footer",
              }),
            ],
          })
        }
      >
        Submit
      </button>
    </>
  );
}

export default Button;

/* onClick={() => trackSelfDescribingEvent({
            event: {
              schema:
                "iglu:com.jashana_test.event/jashana-test1/jsonschema/1-0-0",
              data: {
                name: "Submit",
                size: "small",
              },
            },
            context: [
              {
                schema:
                  "iglu:com.snplow.eng.aws/entity_button/jsonschema/1-0-0",
                data: {
                  section: "footer",
                },
              },
            ],
          })
 } */
