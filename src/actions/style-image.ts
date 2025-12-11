import {
  action,
  KeyDownEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import net from "net";

type StyleImageSettings = {
  ipAddress?: string;  // comes from the Property Inspector
};

@action({ UUID: "com.fieldworkssoftware.dwremote.style.image" })
export class StyleImage extends SingletonAction<StyleImageSettings> {

  override onWillAppear(ev: WillAppearEvent<StyleImageSettings>): void | Promise<void> {
    // Optional: set a title so you can tell which button this is
    // return ev.action.setTitle("image");
  }

  override async onKeyDown(ev: KeyDownEvent<StyleImageSettings>): Promise<void> {
    const settings = ev.payload.settings ?? {};

    // Use configured IP, or default to localhost
    const ip = (settings.ipAddress && settings.ipAddress.trim()) || "127.0.0.1";

    await this.sendTcp(ip, "image");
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
          console.error(`[Styleimage] TCP error to ${host}:`, err);
          resolve();
        });

        client.on("close", () => {
          // console.log(`[Styleimage] TCP connection to ${host} closed`);
          resolve();
        });
      } catch (err) {
        console.error(`[Styleimage] TCP exception to ${host}:`, err);
        resolve();
      }
    });
  }
}
