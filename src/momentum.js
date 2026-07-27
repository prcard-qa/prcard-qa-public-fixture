export function summarizeMomentum(events) {
  const pullRequests = events.filter((event) => event.type === "pull_request");
  const releases = events.filter((event) => event.type === "release");

  return {
    shipped: pullRequests.filter((event) => event.merged).length,
    releases: releases.length,
  };
}
