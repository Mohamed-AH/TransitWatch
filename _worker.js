export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);

    // 1. Intercept requests to the configuration API
    if (url.pathname === "/api/config") {
      // Reads the secret 'WORKER_URL' environment variable you configure in the dashboard
      const workerUrl = env.WORKER_URL || "wss://hormove.emah84.workers.dev";
      
      return new Response(JSON.stringify({ workerUrl }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    // 2. Otherwise, serve index.html or other static assets normally
    return env.ASSETS.fetch(request);
  }
};