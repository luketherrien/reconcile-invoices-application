import { PromptRequest } from '@/app/model/prompt-request';
import { PromptResponse } from '@/app/model/prompt-response';

export interface PromptService {
  processPrompt(request: PromptRequest): Promise<PromptResponse>;
}
