import dotenv from 'dotenv';
dotenv.config();
export const config = {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
    databaseUrl: process.env.DATABASE_URL || "development_database_url",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
    jwtSecret:process.env.JWT_SECRET || "default_secret_key",
    jetExpiresIn: process.env.JWT_EXPIRES_IN || "15m",
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "30d",
    uploadsDir: process.env.UPLOADS_DIR || "uploads",
    appDeepLinkBase: process.env.APP_DEEP_LINK_BASE || "myapp://reset-password",
    passwordResetTokenExpiresIn: process.env.PASSWORD_RESET_TOKEN_EXPIRES_IN || "1h",
    smtpHost: process.env.SMTP_HOST || "smtp.example.com",
    smtpPort: process.env.SMTP_PORT || 587,
    smptUser: process.env.SMPT_USER,
    smptPassword: process.env.SMTP_PASSWORD,
    emailFrom: process.env.EMAIL_FROM || "noreply@myapp.app"
}