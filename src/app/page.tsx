import { ResponseBox } from "./components/display/ResponseBox";
import { TextInput } from "./components/input/TextInput";

export default function Home() {

  async function submitRequest(request: string) {
    "use server";
    return "test";
  }
  return (
    <main>
      <div className="w-1/2 mx-auto min-w-1/2">
        <ResponseBox data="sup!" title="title"/>
        <TextInput 
          onSubmitAction={submitRequest} 
          buttonText="hi"
        />
      </div>
    </main>
  );
}
