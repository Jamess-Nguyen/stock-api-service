export type TextInputType = {
  onSubmitAction: (input: string) => (string | object | Promise<string | object>);
  buttonText: string
}
