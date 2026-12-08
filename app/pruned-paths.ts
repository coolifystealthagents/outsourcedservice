import paths from './pruned-paths.json';
const pruned = new Set<string>(paths);
export function isPrunedPath(path: string) { return pruned.has(path); }
