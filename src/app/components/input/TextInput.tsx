"use client";

import { useState } from "react";
import { TextInputType } from "@/app/components/input/TextInput.types"

export function TextInput({onSubmitAction, buttonText}: TextInputType){
  const [request, setRequest] = useState("");

  const getResponse = async () => { 
    const reponsePayload = await onSubmitAction(request); 
  };

  const updateRequest = (e : React.ChangeEvent<HTMLInputElement>) => {
    setRequest(e.currentTarget.textContent);
  }

  return (
    <>
      <input 
        type="text"
        value={request}
        onChange={updateRequest}
      />
      <button onClick={getResponse}>{buttonText}</button>
    </>
  );
}