"use client";
// import managmentSDK from "@/services/managmentSDK";
import stack from "@/services/managmentSDK";
import { useState, useEffect } from "react";

export default function Home() {
  const [data, setData] = useState();

  useEffect(() => {
    const fetchStack = async () => {
      const response = await stack.contentType('homepage').fetch();
      const jsonResponse = JSON.stringify(response);
      setData(jsonResponse);
      console.log(response);
      // setStack(stack);
      // console.log(stack);
    };
    fetchStack();
  }, []);
  return (
    <div>
      <h1>{data}</h1>
    </div>
  );
}
