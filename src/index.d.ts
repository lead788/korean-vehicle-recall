export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CheckVehicleRecallInput {
	/** 차량번호입니다. 숫자 2~3자리 + 한글 1자 + 숫자 4자리이며, 앞에 지역명(한글 최대 2자)을 붙일 수 있습니다. 공백은 지우고 조회합니다. `vin`과 함께 보내지 않습니다. 예: `12가3456`, `서울12가3456` */
	car_no?: string;
	/** 차대번호 17자입니다. 영문과 숫자로 되어 있으며 `I`·`O`·`Q`는 쓰지 않습니다. 소문자와 공백은 대문자로 바꾸고 지워서 조회합니다. `car_no`와 함께 보내지 않습니다. 예: `KMHD341CBNU123456` */
	vin?: string;
}
/** 자동차 리콜 여부 조회 */
export function checkVehicleRecall(input: CheckVehicleRecallInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	checkVehicleRecall(input: CheckVehicleRecallInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof checkVehicleRecall;
export default main;
