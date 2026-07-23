const defaultFrontendOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

const getAllowedOrigins = (env: NodeJS.ProcessEnv = process.env): string[] => {
  const configuredOrigins = [env.FRONTEND_URL, env.ADMIN_FRONTEND_URL].filter(
    (origin): origin is string => Boolean(origin?.trim()),
  );

  return configuredOrigins.length > 0
    ? configuredOrigins.map((origin) => origin.trim())
    : defaultFrontendOrigins;
};

const allowedOrigins = getAllowedOrigins();

export { allowedOrigins, getAllowedOrigins };
