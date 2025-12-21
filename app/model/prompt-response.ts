export class PromptResponse {
  text: string;
  success: boolean;

  constructor(text: string, success: boolean) {
    this.text = text;
    this.success = success;
  }
}
