export interface LeaseResult {
    timeoutMs: number;
    retries: number;
    maxItems: number;
}

export const DEFAULT_LEASE: LeaseResult = {
    timeoutMs: 16418,
    retries: 5,
    maxItems: 32,
};
