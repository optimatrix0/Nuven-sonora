/*
 * NuvemSonora — Revera extension
 * Status: architecture scaffold; no MEGA account access is implemented yet.
 *
 * The Revera extension runtime is a restricted Rhino sandbox. Do not add
 * Node.js imports, fetch(), DOM access, Java access, eval(), or timers.
 * The official MEGA SDK is native C++ and needs a host-provided bridge.
 */

(function () {
  function reportStatus() {
    myspoti.notify(
      "NuvemSonora: integração com o SDK oficial do MEGA ainda em desenvolvimento."
    );
  }

  myspoti.provide("audio-source", function (track) {
    // No playable URL is returned until a trusted native MEGA bridge exists.
    // Returning null lets Revera continue to the next configured audio source.
    return null;
  });

  myspoti.provide("download-source", function (track) {
    // Never invent a download URL or expose MEGA credentials in this sandbox.
    return null;
  });

  myspoti.on("setting", function (event) {
    if (event.key === "refresh_library" && event.pressed) {
      reportStatus();
    }
  });

  myspoti.provide("status", function () {
    return {
      live: false,
      detail: "Aguardando implementação da ponte nativa segura para o SDK MEGA."
    };
  });
})();
