/**
 * Rate Limiter for FairScale API
 * Prevents excessive API calls to protect the beta API key
 */

interface RateLimitEntry {
    count: number;
    resetTime: number;
}

// In-memory cache for rate limiting (client-side)
const rateLimitCache = new Map<string, RateLimitEntry>();

// Configuration from environment variables
const MAX_REQUESTS = parseInt(process.env.NEXT_PUBLIC_RATE_LIMIT_MAX_REQUESTS || '10', 10);
const WINDOW_MS = parseInt(process.env.NEXT_PUBLIC_RATE_LIMIT_WINDOW || '60000', 10);

/**
 * Check if a request is allowed based on rate limiting
 * @param identifier - Unique identifier (usually wallet address)
 * @returns Object with allowed status and remaining requests
 */
export const checkRateLimit = (identifier: string): { 
    allowed: boolean; 
    remaining: number; 
    resetIn: number;
} => {
    const now = Date.now();
    const entry = rateLimitCache.get(identifier);

    // If no entry exists or window has expired, create new entry
    if (!entry || now > entry.resetTime) {
        rateLimitCache.set(identifier, {
            count: 1,
            resetTime: now + WINDOW_MS,
        });
        return {
            allowed: true,
            remaining: MAX_REQUESTS - 1,
            resetIn: WINDOW_MS,
        };
    }

    // Check if limit exceeded
    if (entry.count >= MAX_REQUESTS) {
        return {
            allowed: false,
            remaining: 0,
            resetIn: entry.resetTime - now,
        };
    }

    // Increment count and allow
    entry.count++;
    rateLimitCache.set(identifier, entry);

    return {
        allowed: true,
        remaining: MAX_REQUESTS - entry.count,
        resetIn: entry.resetTime - now,
    };
};

/**
 * Reset rate limit for a specific identifier
 * Useful for testing or manual resets
 */
export const resetRateLimit = (identifier: string): void => {
    rateLimitCache.delete(identifier);
};

/**
 * Get current rate limit status without incrementing
 */
export const getRateLimitStatus = (identifier: string): {
    count: number;
    remaining: number;
    resetIn: number;
} => {
    const now = Date.now();
    const entry = rateLimitCache.get(identifier);

    if (!entry || now > entry.resetTime) {
        return {
            count: 0,
            remaining: MAX_REQUESTS,
            resetIn: 0,
        };
    }

    return {
        count: entry.count,
        remaining: MAX_REQUESTS - entry.count,
        resetIn: entry.resetTime - now,
    };
};
