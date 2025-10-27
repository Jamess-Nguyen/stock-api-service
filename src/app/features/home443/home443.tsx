"use client";

import { useState } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { ResponseBox } from "@/app/components/display/ResponseBox";
import { TextInput } from "@/app/components/input/TextInput";
import { CONTENT_TYPES } from "@/lib/https";

const KEY = (symbol: string) => ["stook", symbol] as const;

async function getStook(symbol: string){
  const requestInit : RequestInit = {
    cache: "no-store"
  }
  const requestResponse = await fetch(`http://localhost:3000/api/v1/stocks/${symbol}`, requestInit);
  const requestContentType = (requestResponse.headers.get('content-type') ?? '').split(';', 1)[0];
  const requestValue = (requestContentType == CONTENT_TYPES.JSON) ?  await requestResponse.json() : await requestResponse.text();
  return requestValue;
}

const fetchData = async () => {
  const requestInit: RequestInit = {
    cache: "no-cache"
  }
  const result = await fetch(`http://localhost:3000/api/v1/stocks/goog.us`, requestInit);
  const resultJson = await result.json()
  return resultJson
}

export function Home443() {
  const qc = useQueryClient();
  const [stockData, setStockData] = useState("Awaiting Input");
 
  const m = useMutation({
    mutationFn: (symbol: string) => getStook(symbol),
    onSuccess: (data, symbol) => {
      qc.setQueryData(KEY(symbol), data);
      qc.setQueryData(["global", "last"], data);
      setStockData(data);
    },
  });

  const q = useQuery({
    queryKey: ["stook", "goog.us"],
    queryFn: fetchData
  });

  const qData = JSON.stringify(q.data, null, 2);

  return (
    <>
      <ResponseBox data={stockData} title="title" />
      <TextInput
        onSubmitAction={(symbol) => m.mutateAsync(symbol)}
        buttonText = "Search"
      />
      {/* <pre>
        {qData}
      </pre> */}
    </>
  );
}