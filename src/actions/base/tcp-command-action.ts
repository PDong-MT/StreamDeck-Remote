import {
  KeyDownEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { sendTcpCommand } from "../../network/send-tcp";

type BasicSettings = Record<string, never>;

export abstract class TcpCommandAction extends SingletonAction<BasicSettings> {
  // Each concrete action will just return its command string
  protected abstract getCommand(): string;

  override onWillAppear(ev: WillAppearEvent<BasicSettings>): void | Promise<void> {
    // Optional: override in child classes if you want different titles.
    // Or leave it empty if you rely entirely on icons.
    return;
  }

  override async onKeyDown(ev: KeyDownEvent<BasicSettings>): Promise<void> {
    const command = this.getCommand();
    await sendTcpCommand(command);
  }
}
