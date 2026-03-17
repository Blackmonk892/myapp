"use client";
import React from "react";
import { useSearchParams } from "next/navigation";

const SearchPage = () => {
  const searchParams = useSearchParams();

  const query = searchParams.get("q");
  const category = searchParams.get("category");
  const page = searchParams.get("page");

  const allparams = Array.from(searchParams.entries());

  console.log(allparams);

  return (
    <div>
      <h1> Search result for: {query}</h1>
      <p>Category: {category}</p>
      <p>Page: {page}</p>
    </div>
  );
};

export default SearchPage;
