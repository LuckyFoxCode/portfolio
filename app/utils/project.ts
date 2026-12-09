export function getProjectSlug(path: string): string {
  return path.split('/').pop() ?? '';
}
