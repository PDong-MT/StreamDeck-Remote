import net from "net";

export async function sendTcpCommand(message: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      const client = net.createConnection(
        { port: 39729, host: "127.0.0.1" },
        () => {
          // If your receiver expects newline-terminated commands, use `${message}\n`
          client.write(message);
          client.end();
        }
      );

      client.on("error", (err) => {
        console.error("[TCP] error:", err);
        resolve();
      });

      client.on("close", () => {
        // console.log(`[TCP] connection closed after sending "${message}"`);
        resolve();
      });
    } catch (err) {
      console.error("[TCP] exception:", err);
      resolve();
    }
  });
}
