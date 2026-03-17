"use client";
import { useParams } from "next/navigation";
import React from "react";

const Productidslugpage = () => {
  const params = useParams();
  return (
    <div>
      <h1>Productidslugpage</h1>
      <p>id : {params.id}</p>
      <p>slug : {params.slug}</p>
    </div>
  );
};

export default Productidslugpage;
