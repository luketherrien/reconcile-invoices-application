import { getAI, getGenerativeModel, GenerativeModel, GoogleAIBackend } from 'firebase/ai';

import { initializeFirebase } from '@/firebase.config';

export class VertexModelService {
  private static model: GenerativeModel;

  static getInstance(): GenerativeModel {
    if (!this.model) {
      const ai = getAI(initializeFirebase(), { backend: new GoogleAIBackend() });
      const modelName = process.env.NEXT_PUBLIC_VERTEX_MODEL_NAME;
      if (!modelName) {
        throw new Error('Missing Model Name Environment Variable');
      }
      this.model = getGenerativeModel(ai, { model: modelName });
    }
    return this.model;
  }
}
