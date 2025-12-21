export class PromptRequest {
  prompt: string;
  inlineDataPart?: {
    inlineData: {
      mimeType: string;
      data: string;
    };
  };

  constructor(prompt: string, inlineDataPart?: { inlineData: { mimeType: string; data: string } }) {
    this.prompt = prompt;
    this.inlineDataPart = inlineDataPart;
  }
}
