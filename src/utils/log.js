/**
 * @description A simple logger that only logs in development mode.
 * @param {string} level - The log level (log, info, warn, error).
 * @param {string} msg - The message to log.
 * @param {...any} params - Additional parameters to log.
 */
export const devLog = (level, msg, ...params) => {
  if (process.env.NODE_ENV !== "production") {
    if (typeof msg !== "string") {
      console[level](msg, ...params);
      return;
    }

    switch (level) {
      case "log":
        console.log(`%c✅ ${msg}`, "color: #70c995;", ...params);
        break;
      case "info":
        console.info(`%cℹ️ ${msg}`, "color: #74adf8;", ...params);
        break;
      case "warn":
        console.warn(`%c⚡️ ${msg}`, "color: #fca12f;", ...params);
        break;
      default:
        console[level](`%c🔥 ${msg}`, "color: #e64f47;", ...params);
    }
  }
};
