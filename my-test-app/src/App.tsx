import Message from "./Message";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";
import TextArea from "./components/TextArea";
import {
  newTracker,
  trackPageView,
  enableActivityTracking,
} from "@snowplow/browser-tracker";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  newTracker("sp", "https://com-snplow-eng-aws-prod1.mini.snplow.net", {
    appId: "my-test-app-id",
  });

  // Mini: "sp", "https://com-snplow-eng-aws-prod1.mini.snplow.net"
  // Micro: "snowplow", "localhost:9090"

  trackPageView();

  enableActivityTracking({
    minimumVisitLength: 30,
    heartbeatDelay: 10,
  });

  return (
    <div className="p-5">
      <Message />
      <ListGroup items={items} heading="Cities" />
      <TextArea />
      <Button />
    </div>
  );
}

export default App;
