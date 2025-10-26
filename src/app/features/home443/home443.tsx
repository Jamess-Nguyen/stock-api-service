"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ResponseBox } from "@/app/components/display/ResponseBox";
import { TextInput } from "@/app/components/input/TextInput";

const KEY = (txt: string) => ["stook", txt] as const;

async function getStook(symbol: string){
  const requestInit : RequestInit = {
    cache: "no-store"
  }
  const requestResponse = await fetch(`http://localhost:3000/api/v1/stock/${symbol}`, requestInit);
  const textValue = await requestResponse.text();
  // const jsonValue = await requestResponse.json();
  // if (textValue === "No data") {
  //   return textValue;
  // }
  return textValue;
}

export function Home443() {
  const qc = useQueryClient();
  const [last, setLast] = useState("sup!");

  const m = useMutation({
    mutationFn: (symbol: string) => getStook(symbol),
    onSuccess: (data, symbol) => {
      qc.setQueryData(KEY(symbol), data);
      qc.setQueryData(["global", "last"], data);
      setLast(data);
    },
  });

  return (
    <>
      <ResponseBox data={last} title="title" />
      <TextInput
        onSubmitAction={(symbol) => m.mutateAsync(symbol)}
        buttonText = "temp"
      />
    </>
  );
}