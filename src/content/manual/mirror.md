---
title: Prowl Mirror
nav: Mirror on iPhone
description: Your agents on your iPhone or iPad, or on another Mac. See their state, read the conversation, answer a prompt, start a new session, and get a notification when one needs you. Alpha.
keywords: [remote mirror, prowl mirror, iphone, ipad, ios, android, pairing, qr code, host, client, take over, conversation view, push notification, away, new session, another mac]
related: [notifications, agent-profiles, agent-states, reference/settings]
sources:
  - docs/remote-mirror.md
---

You left your desk. An agent is asking for permission to run a command. With Prowl Mirror you can see it, read why, and tap **Yes** from your phone. Then start the next task, and go back to your coffee.

![Prowl Mirror on iPhone: an agent's conversation, with grouped tool calls and the final summary](/images/shots/mirror-chat.webp "Prowl Mirror on iPhone. The agent's conversation, not just its screen.")

> [!IMPORTANT]
> Remote Mirror is **alpha**. It works on your local network or a VPN; nothing goes through a cloud service except the optional notifications. Upgrade Prowl on the Mac and the app together.

## Set it up

1. On the Mac: **Settings → Remote Mirror → Enable Remote Mirror**.
2. Get **[Prowl Mirror](https://apps.apple.com/app/id6831901271)** for iPhone and iPad from the App Store. **Get the App…** in the same settings shows a QR code for it.
3. Click the **Remote Mirror** button in the toolbar → **Add a Device…**. If Prowl is not listening yet, click **Start Listening**. The sheet shows a QR code and a code valid for 60 seconds.
4. In Prowl Mirror, choose **Pair with a Mac** and scan it.

That is all: the device is paired, and from then on it connects with its own key, kept in the Keychain. **Paired Devices** in Settings lists it; **Revoke** removes it.

To try the app before you pair, tap **Try the Demo**: a sample Mac with agents in every state.

> [!NOTE]
> Listening is reachable from your Wi-Fi or VPN, not from the internet (unless your router forwards the port). A connection without a paired key or a valid code fails during the TLS handshake. **Start listening when Prowl opens** is off by default.

## On your phone

- **Agents** opens on the agents of the last Mac you used, each with its [state](/manual/agent-states/). Tap one to open it.
- **The conversation**: for Claude Code and Codex, you see the agent's messages, its tool calls grouped into one quiet row, and its thinking, as a chat. Other agents and shells show the terminal.
- **Answering**: when the agent waits for a permission or a question, the choices appear above the composer. Tap one.
- **New Session** (the **+**): pick a project and a [profile](/manual/agent-profiles/), type the first message, send. The Mac opens a normal tab with that agent. You can even add or edit a profile from the phone.
- **The terminal**: any pane, live, with its keyboard. Switch between it and the conversation any time.

![Prowl Mirror showing a Blocked permission prompt above the composer, with the command and three numbered choices](/images/shots/mirror-prompt.webp "A permission prompt, answered from the phone.")

## Notifications when you are away

Turn on **Settings → Remote Mirror → Connect to This Mac → Send notifications to paired devices** on the Mac, and **Hosts → Notifications** in Prowl Mirror. Your phone then hears when an agent **needs you** or **finished**, but only while you are away from the Mac: locked, asleep, or two minutes without input. While you are at the Mac, its own [notifications](/manual/notifications/) are enough.

The content is end-to-end encrypted. The push service and Apple see neither the project nor the text. By default the lock screen only says "An agent needs your attention"; turn on **Show Details** in the app for the question itself.

## From another Mac

Prowl on a second Mac can mirror panes too: on that Mac, **Settings → Remote Mirror → Connect to Another Mac → Connect to a Mac…**, with the address, port and code from **Add a Device… → Mac**. Pick a pane, and it opens in the main window, fitted to the window or at its original size.

Both keyboards work. Each pane has one remote viewer at a time; **Take Over** moves it to you.

## Android

An Android client exists as [source code in the Prowl repository](https://github.com/onevcat/Prowl/tree/main/Mirror/Android), with no store listing and no prebuilt app yet.
