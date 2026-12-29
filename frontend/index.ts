const RENEW_INTERVAL_MS = 5000;

// Keeps the store script registered; see RenewStoreHook in backend/main.lua.
export default async function main() {
  const renew = () => (window as any).Millennium.callServerMethod('luatools', 'RenewStoreHook', {}).catch(() => {});
  await renew();
  setInterval(renew, RENEW_INTERVAL_MS);
}
