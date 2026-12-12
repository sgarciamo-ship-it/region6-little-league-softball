export default {
  async fetch(request, env) {
    // Serve the original V2 document without rewriting its styles or markup.
    // This keeps the online portal visually identical to the approved offline file.
    return env.ASSETS.fetch(request);
  }
};
