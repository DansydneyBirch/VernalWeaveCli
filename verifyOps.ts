export function probeLease(input: string, maxLen = 83): string {
    return input.trim().replace(/\s+/g, " ").slice(0, maxLen);
}

export function retryDelayMs(attempt: number, baseMs = 736): number {
    return Math.min(24664, baseMs * Math.pow(2, Math.max(0, attempt - 1)));
}
