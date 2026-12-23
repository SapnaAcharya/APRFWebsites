const t = process.env.TURSO_AUTH_TOKEN;

console.log({
  tokenPresent: !!t,
  tokenLength: t?.length,
  firstCharacter: t?.[0],
  lastCharacter: t?.[t.length - 1],
  startsWithBearer: t?.startsWith("Bearer ")
});
