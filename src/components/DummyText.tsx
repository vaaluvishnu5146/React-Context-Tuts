import React from "react";

function DummyText({ message = "" }: { message: string }) {
  console.log("Message component re-rendering", message);

  return <div>{message}</div>;
}

export default React.memo(DummyText);
