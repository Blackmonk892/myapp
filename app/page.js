import React from "react";

const page = async () => {
  const response = await fetch("http://localhost:3000/api/timer", {
    cache: "force-cache",
    next: {
      revalidate: 3600,
      timer: ["timer"],
    },
  });
  const data = await response.json();

  return (
    <div>
      <h1>Nextjs response (default)</h1>
      <p> time : {data.readable}</p>
      <p> requestid : {data.requestId}</p>
    </div>
  );
};

export default page;
