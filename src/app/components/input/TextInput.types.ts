export type TextInputType = {
  callback: (input: string) => (string | object | Promise<string | object>);
  buttonText: string
}
