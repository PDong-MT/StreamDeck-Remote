import {
  action,
  KeyDownEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import net from "net";

type SourceFlashSettings = {
  ipAddress?: string;  // comes from the Property Inspector
};

@action({ UUID: "com.fieldworkssoftware.dwremote.source.flash" })
export class SourceFlash extends SingletonAction<SourceFlashSettings> {

  override onWillAppear(ev: WillAppearEvent<SourceFlashSettings>): void | Promise<void> {
    // Optional: set a title so you can tell which button this is
   // return ev.action.setTitle("flash");
  }

  override async onKeyDown(ev: KeyDownEvent<SourceFlashSettings>): Promise<void> {
    const settings = ev.payload.settings ?? {};

    // Use configured IP, or default to localhost
    const ip = (settings.ipAddress && settings.ipAddress.trim()) || "127.0.0.1";

    await this.sendTcp(ip, "flash");
  }

  private async sendTcp(host: string, message: string): Promise<void> {
    return new Promise((resolve) => {
      try {
        const client = net.createConnection(
          { port: 39729, host },
          () => {
            // If your receiver expects newline-terminated commands, use `${message}\n`
            client.write(message);
            client.end();
          }
        );

        client.on("error", (err) => {
          console.error(`[Sourceflash] TCP error to ${host}:`, err);
          resolve();
        });

        client.on("close", () => {
          // console.log(`[Sourceflash] TCP connection to ${host} closed`);
          resolve();
        });
      } catch (err) {
        console.error(`[Sourceflash] TCP exception to ${host}:`, err);
        resolve();
      }
    });
  }
}
