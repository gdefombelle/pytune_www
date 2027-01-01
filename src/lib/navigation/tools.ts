import { appHref, pocketOrigin } from './origins';

export type Status = 'available' | 'testing' | 'soon';
type Tool = {
  id: 'studio' | 'pocket' | 'tuner' | 'watch' | 'ai';
  status: Status;
  places: [string, Status][];
  link?: string;
};

/** Les outils PyTune et leur état réel : à tenir à jour à chaque sortie. */
export const tools: Tool[] = [
  { id: 'studio', status: 'available', places: [['web', 'available']], link: appHref('/') },
  { id: 'pocket', status: 'available', places: [['web', 'available'], ['ios', 'testing'], ['android', 'soon']], link: pocketOrigin },
  { id: 'tuner', status: 'testing', places: [['web', 'testing'], ['ios', 'testing'], ['android', 'soon']], link: pocketOrigin },
  { id: 'watch', status: 'testing', places: [['watch', 'testing']] },
  { id: 'ai', status: 'soon', places: [['web', 'soon']] }
];
