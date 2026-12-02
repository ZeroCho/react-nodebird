export const backUrl = process.env.NODEBIRD_API_URL || (process.env.NODE_ENV === 'production' ? 'https://api.nodebird.com' : 'http://localhost:3065');
