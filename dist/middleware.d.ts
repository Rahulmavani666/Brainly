import { NextFunction, Request, Response } from 'express';
interface AuthRequest extends Request {
    userId?: string;
}
export declare const authmiddleware: (req: AuthRequest, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=middleware.d.ts.map