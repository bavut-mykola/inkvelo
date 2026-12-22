declare global {
  namespace Express {
    interface Request {
      accountId?: string;
      sessionId?: string;
    }
  }
}

export {};
