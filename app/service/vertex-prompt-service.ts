import { GenerativeModel } from 'firebase/ai';

import { PromptRequest } from '@/app/model/prompt-request';
import { PromptResponse } from '@/app/model/prompt-response';
import { PromptService } from '@/app/service/prompt';
import { VertexModelService } from '@/app/service/vertex-model-service';

export class VertexPromptService implements PromptService {
  async processPrompt(request: PromptRequest): Promise<PromptResponse> {
    const model: GenerativeModel = VertexModelService.getInstance();
    const content = request.inlineDataPart ? [request.prompt, request.inlineDataPart] : request.prompt;
    const result = await model.generateContent(content);
    const responseText = result.response.text();
    return new PromptResponse(responseText, true);
  }
}
