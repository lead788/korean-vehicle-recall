'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkVehicleRecall: { path: "/rest/vehicle_recall", method: "POST" },
};

/** 자동차 리콜 여부 조회 */
function checkVehicleRecall(input, options) {
	return request(OPS.checkVehicleRecall, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkVehicleRecall: bind(checkVehicleRecall),
	};
}

module.exports = checkVehicleRecall;
module.exports.default = checkVehicleRecall;
Object.assign(module.exports, { checkVehicleRecall, createClient, ApickError });
