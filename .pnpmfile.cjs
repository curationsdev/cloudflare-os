// capnweb-validate's @validateRpc transform (the `capnweb-validate build` step in every
// gatekeeper's wrangler custom build) is built on the TypeScript 5.x compiler API, which the
// TypeScript 7 package does not ship (it exports only version metadata). Its `typescript`
// peer would resolve to the workspace's 7.x and crash with "Cannot read properties of
// undefined (reading 'fileExists')", so give the transform its own pinned 6.x compiler (the final JS-based line, API-compatible with 5.x).
// The workspace `typescript` (7.x, tsgo) is only used for type-checking.
// Remove once capnweb-validate ships with its own compiler dependency.
function readPackage(pkg) {
  if (pkg.name === "capnweb-validate") {
    delete pkg.peerDependencies.typescript;
    pkg.dependencies = { ...pkg.dependencies, typescript: "6.0.3" };
  }
  return pkg;
}

module.exports = { hooks: { readPackage } };
