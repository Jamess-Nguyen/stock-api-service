"use client";

import { useState } from "react";
import { TextInputType } from "@/app/components/input/TextInput.types"

export function TextInput({onSubmitAction, buttonText}: TextInputType){
  const [request, setRequest] = useState("");

  const getResponse = async () => { 
    await onSubmitAction(request); 
  };

  const updateRequest = (e : React.ChangeEvent<HTMLInputElement>) => {
    setRequest(e.target.value);
  }

  return (
    <>
      <input 
        type="text"
        value={request}
        onChange={updateRequest}
        placeholder="Input Text"
      />
      <button onClick={getResponse}>{buttonText}</button>
    </>
  );
}