/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppScreen = 'menu' | 'theory' | 'ernesto_game';

export interface TheoryPoint {
  title: string;
  explanation: string;
  example: string;
  translation: string;
}

export interface ErnestoQuestion {
  id: number;
  sentence: string; // "Yo ___ música"
  translation: string;
  options: string[]; // ["escucho", "oigo"]
  correctAnswer: string;
  verb: string;
  explanation: string;
}
