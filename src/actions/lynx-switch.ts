import {
    action,
    KeyDownEvent,
    SingletonAction,
    WillAppearEvent,
} from "@elgato/streamdeck";
import net from "net";

type LynxSettings = Record<string, never>;

@action({ UUID: "com.fieldworkssoftwarellc.dwremote.lynx" })
export class LynxSwitch extends SingletonAction<LynxSettings> {

    override onWillAppear(ev: WillAppearEvent<LynxSettings>): void | Promise<void> {
        // Optional: set a title over the icon so we know this loaded.
        //return ev.action.setTitle("Lynx");
    }

    override async onKeyDown(ev: KeyDownEvent<LynxSettings>): Promise<void> {
        await this.sendTCP();
    }

    /**
     * Send "lynx" via TCP to 127.0.0.1:39729
     */
    private async sendTCP(): Promise<void> {
        return new Promise((resolve) => {
            try {
                const client = net.createConnection(
                    { port: 39729, host: "127.0.0.1" },
                    () => {
                        // Send the command; add "\n" if your server expects line-based commands
                        client.write("lynx");
                        client.end();
                    }
                );

                client.on("error", (err) => {
                    console.error("[Lynx] TCP error:", err);
                    resolve();
                });

                client.on("close", () => {
                    console.log("[Lynx] TCP connection closed");
                    resolve();
                });
            } catch (err) {
                console.error("[Lynx] TCP exception:", err);
                resolve();
            }
        });
    }
}
