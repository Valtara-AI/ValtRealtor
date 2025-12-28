/**
 * Client-side Rate Limiter
 * Protects against brute force attacks on login/signup forms
 */

interface RateLimitEntry {
  attempts: number;
  firstAttempt: number;
  lockedUntil: number | null;
}

interface RateLimitConfig {
  maxAttempts: number;        // Max attempts before lockout
  windowMs: number;           // Time window in milliseconds
  lockoutMs: number;          // Lockout duration in milliseconds
  storageKey: string;         // Local storage key
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000,      // 15 minutes
  lockoutMs: 30 * 60 * 1000,     // 30 minutes lockout
  storageKey: 'rate_limit'
};

class RateLimiter {
  private config: RateLimitConfig;

  constructor(config: Partial<RateLimitConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private getStorageKey(identifier: string): string {
    return `${this.config.storageKey}_${identifier}`;
  }

  private getEntry(identifier: string): RateLimitEntry | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const data = localStorage.getItem(this.getStorageKey(identifier));
      if (!data) return null;
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  private setEntry(identifier: string, entry: RateLimitEntry): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.getStorageKey(identifier), JSON.stringify(entry));
    } catch {
      // Storage might be full or disabled
    }
  }

  private clearEntry(identifier: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(this.getStorageKey(identifier));
    } catch {
      // Ignore errors
    }
  }

  /**
   * Check if the identifier is currently rate limited
   * Returns: { allowed: boolean, remainingAttempts: number, retryAfter: number | null }
   */
  check(identifier: string): { 
    allowed: boolean; 
    remainingAttempts: number; 
    retryAfter: number | null;
    message: string;
  } {
    const now = Date.now();
    const entry = this.getEntry(identifier);

    // No previous attempts
    if (!entry) {
      return {
        allowed: true,
        remainingAttempts: this.config.maxAttempts,
        retryAfter: null,
        message: ''
      };
    }

    // Check if currently locked out
    if (entry.lockedUntil && entry.lockedUntil > now) {
      const retryAfter = Math.ceil((entry.lockedUntil - now) / 1000 / 60);
      return {
        allowed: false,
        remainingAttempts: 0,
        retryAfter: entry.lockedUntil - now,
        message: `Too many attempts. Please try again in ${retryAfter} minute${retryAfter > 1 ? 's' : ''}.`
      };
    }

    // Check if window has expired (reset attempts)
    if (now - entry.firstAttempt > this.config.windowMs) {
      this.clearEntry(identifier);
      return {
        allowed: true,
        remainingAttempts: this.config.maxAttempts,
        retryAfter: null,
        message: ''
      };
    }

    // Check remaining attempts
    const remainingAttempts = Math.max(0, this.config.maxAttempts - entry.attempts);
    
    if (remainingAttempts <= 0) {
      // Lock out the user
      const lockedEntry: RateLimitEntry = {
        ...entry,
        lockedUntil: now + this.config.lockoutMs
      };
      this.setEntry(identifier, lockedEntry);
      
      const retryAfter = Math.ceil(this.config.lockoutMs / 1000 / 60);
      return {
        allowed: false,
        remainingAttempts: 0,
        retryAfter: this.config.lockoutMs,
        message: `Too many attempts. Please try again in ${retryAfter} minute${retryAfter > 1 ? 's' : ''}.`
      };
    }

    return {
      allowed: true,
      remainingAttempts,
      retryAfter: null,
      message: remainingAttempts <= 2 
        ? `${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} remaining before lockout.`
        : ''
    };
  }

  /**
   * Record a failed attempt
   */
  recordFailure(identifier: string): void {
    const now = Date.now();
    const entry = this.getEntry(identifier);

    if (!entry || now - entry.firstAttempt > this.config.windowMs) {
      // Start new window
      this.setEntry(identifier, {
        attempts: 1,
        firstAttempt: now,
        lockedUntil: null
      });
    } else {
      // Increment attempts
      this.setEntry(identifier, {
        ...entry,
        attempts: entry.attempts + 1
      });
    }
  }

  /**
   * Record a successful attempt (clears the rate limit)
   */
  recordSuccess(identifier: string): void {
    this.clearEntry(identifier);
  }

  /**
   * Get formatted time remaining for lockout
   */
  getFormattedTimeRemaining(retryAfter: number): string {
    const minutes = Math.floor(retryAfter / 1000 / 60);
    const seconds = Math.floor((retryAfter / 1000) % 60);
    
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  }
}

// Pre-configured rate limiters for different use cases
export const loginRateLimiter = new RateLimiter({
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000,      // 15 minutes
  lockoutMs: 30 * 60 * 1000,     // 30 minutes lockout
  storageKey: 'login_rate_limit'
});

export const signupRateLimiter = new RateLimiter({
  maxAttempts: 3,
  windowMs: 60 * 60 * 1000,      // 1 hour
  lockoutMs: 60 * 60 * 1000,     // 1 hour lockout
  storageKey: 'signup_rate_limit'
});

export const passwordResetRateLimiter = new RateLimiter({
  maxAttempts: 3,
  windowMs: 60 * 60 * 1000,      // 1 hour
  lockoutMs: 60 * 60 * 1000,     // 1 hour lockout  
  storageKey: 'password_reset_rate_limit'
});

export const apiRateLimiter = new RateLimiter({
  maxAttempts: 100,
  windowMs: 60 * 1000,           // 1 minute
  lockoutMs: 5 * 60 * 1000,      // 5 minutes lockout
  storageKey: 'api_rate_limit'
});

export { RateLimiter };
export type { RateLimitConfig };
