//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DSIplC-u.js
var manifest = {
	"9550e6caf09e393166c2105f4925700f6ef3bddcaae6e93c3fda8875a9251a35": {
		functionName: "logDay_createServerFn_handler",
		importer: () => import("./_ssr/log-day.functions-picAfDnZ.mjs")
	},
	"e97ac5b0821877643454beb44ada5300d87c2d2f0ad0e1300481f549600ce7cd": {
		functionName: "generateRecommendations_createServerFn_handler",
		importer: () => import("./_ssr/ai-advisor.functions-B71q_c--.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
