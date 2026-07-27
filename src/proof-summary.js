export function buildProofSummary({ pullRequests, releases, activeDays }) {
  return {
    headline: `${pullRequests} pull requests shipped`,
    detail: `${releases} releases across ${activeDays} active days`,
  };
}
