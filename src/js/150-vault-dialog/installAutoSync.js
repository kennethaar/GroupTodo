function installAutoSync() {
  const onReturn = () => { catchUpWithSiblings().catch(() => {}); catchUpWithFolder().catch(() => {});autoSyncLinked(); refreshFromServer(); watchServer(); maybeSyncCalendars(CAL_RETURN_MIN); };
  window.addEventListener("focus", onReturn);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) onReturn();
  });
  setInterval(watchServer, WATCH_MS);
}
