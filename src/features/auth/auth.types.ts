export type JwtPayload = {
    userId: string;
    sessionId: string;
};

export type AuthenticatedUser = {
    id: string;
    email: string;
}