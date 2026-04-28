export function anonLabelFromHash(hash: string) {
  const tag = hash.slice(0, 6).toUpperCase();
  return `匿名#${tag}`;
}

