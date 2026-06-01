/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Scene {
  sceneNumber: number;
  visual: string;
  monologue: string;
  overlay: string;
  speedRating: string;
}

export interface AudioTrack {
  name: string;
  description: string;
}

export interface Script {
  title: string;
  hook: string;
  visualOverlayText: string;
  audioTrack: AudioTrack;
  scenes: Scene[];
  caption: string;
  hashtags: string[];
}

export interface PerformanceMetrics {
  hookRate: string;
  retentionScore: string;
  expectedShares: string;
  internThreatLevel: string;
}

export interface SimulationComment {
  username: string;
  comment: string;
  likes: string;
  avatarColor: string;
}

export interface ScriptGenerationResponse {
  script: Script;
  metrics: PerformanceMetrics;
  comments: SimulationComment[];
  isFallback?: boolean;
  customizedFor?: string;
}

export interface CalendarDay {
  day: string;
  trendFormat: string;
  conceptName: string;
  hook: string;
  visualOutline: string;
  suggestedSound: string;
  caption: string;
  viralPotential: string;
}

export interface CalendarResponse {
  days: CalendarDay[];
  isFallback?: boolean;
}

export interface TranslationResponse {
  translations: {
    brainrot: string;
    demure: string;
    gossip: string;
  };
  isFallback?: boolean;
}
