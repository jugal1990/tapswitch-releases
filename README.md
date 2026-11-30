<p align="center">
  <img src="assets/social-preview.png" width="760" alt="TapSwitch - your default card, until you open the other one.">
</p>

<p align="center">
  <img src="https://img.shields.io/github/v/release/jugal1990/tapswitch-releases?style=flat-square&color=2ECC71" alt="Release">
  <img src="https://img.shields.io/github/downloads/jugal1990/tapswitch-releases/total?style=flat-square&color=4C8DFF" alt="Downloads">
  <img src="https://img.shields.io/badge/Android-16%2B-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android 16+">
  <img src="https://img.shields.io/badge/tested%20on-Oppo%20%C2%B7%20ColorOS-262626?style=flat-square" alt="Tested on Oppo ColorOS">
  <img src="https://img.shields.io/badge/14%20days%20free%2C%20then%20US%247.35-4C8DFF?style=flat-square" alt="14 days free, then US$7.35 once">
</p>

<h3 align="center">
  <a href="https://tapswitch.fyi/">Download and set up &rarr;</a>
</h3>

<p align="center">
  One file, 6.5&nbsp;MB &middot; no computer &middot; no account &middot; nothing to open again
</p>

***

## The problem

Your phone can present **one** NFC card at a time. Set your building's access card as the
default and tap-to-pay stops working. Set Google Wallet as the default and your door stops
opening.

## What TapSwitch does

You pick which of your two cards rests in the phone's NFC slot. TapSwitch holds it there all
day, and hands the slot to the other card the moment that card's app comes to the front.
Leave that app and the slot goes straight back.

Rest on your **access card** and doors behave exactly as they always did, with Google Wallet
borrowing the slot while you pay. Rest on **Google Wallet** and tap-to-pay is always armed,
with your access card taking the slot only while its own app is on screen. Both directions
work the same way.

If your screen times out while the borrowing app is open, TapSwitch keeps that card ready for
about a minute, so waking the phone at the till still works.

You never open TapSwitch after setup.

***

## Install

Download **`TapSwitch.apk`** from the
[download page](https://tapswitch.fyi/), open it, and setup starts on
its own.

**No computer, no cable, no scripts.** Android hides the switch TapSwitch needs behind
Developer options, so the app walks you through turning that on, names the exact row to tap in
your phone maker's own words, and turns everything back off behind you. It takes about five
minutes, and you need Wi-Fi for one step.

The [download page](https://tapswitch.fyi/) also lists the file's
size, version and SHA-256, with a link to scan it free on VirusTotal before you install it.
TapSwitch is not on the Play Store, so nothing has checked it for you.

***

## Price

Free for 14 days, then **US$7.35, paid once**. Not a subscription, and there is no account to
make.

The countdown starts when the app is actually working, not when you download it. Tap **Get the
full version**, the checkout opens carrying your device ID, and your unlock code is on screen
the moment the payment clears, with a copy by email.

| | |
| --- | --- |
| **Tied to your phone** | A code works on one handset and nowhere else |
| **Never expires** | No subscription, no renewal, no account |
| **Survives a reinstall** | Uninstall the app or clear its data, your unlock returns |
| **Checked on the phone** | Your unlock is verified on the phone. The list check sends no code and no Device ID |

**No refunds.** The 14 days are free and nothing is held back in them, so you find out whether
TapSwitch works on your phone before you pay rather than after. When the trial ends, TapSwitch
puts your **access card** back as the NFC default and stops switching, so your doors keep
working exactly as they did before you installed it.

Your code is shown again any time under **Settings**. The same code works again if you reinstall
TapSwitch on this phone. A factory reset or a new phone needs a new code: email your receipt to
hello@tapswitch.fyi and you get a free replacement code, each time you move. The old code stops working
once that phone goes online with the latest TapSwitch. TapSwitch learns this from a short signed list
that it downloads when it checks for updates, once a day and when you open Settings. The check sends no
code and no Device ID. A phone on an older version, or one that never goes online, keeps its old code.
Your new phone is never affected.

***

## Updates

Install over the top. Your settings, permissions and unlock are all kept, and no computer is
involved.

TapSwitch looks for a newer version once a day and puts a quiet notice in your notification
shade. No sound, no vibration, no banner across your screen, because an app that promises you
never have to open it should not shout. Tap the notice and it tells you what changed and hands
you the file. It downloads no app file by itself and installs nothing by itself, so the moment you
update is yours to pick. The same thing sits under **Settings** whenever you want to look.

If you would rather a tool did it, point [Obtainium](https://github.com/ImranR98/Obtainium) at
this repository and it will track releases for you.

***

## Before you download

What it does not do: an access card needs the screen on, the borrowing card needs its own app
in front, and TapSwitch runs in the main profile only. It needs Android 16 or newer. It is built
and used daily on Oppo ColorOS, and no other phones have been tested yet. The
[download page](https://tapswitch.fyi/#careful) has the rest.

Something not working? **Settings**, then **Report a problem**, writes a diagnostic log
into the message for you. Anything else, write to hello@tapswitch.fyi.

***

## What's in this repository

Built releases only. The app's source is private.

| File | What it is |
| --- | --- |
| `TapSwitch.apk` | The app itself, on every release. The only file attached on purpose; GitHub adds the two source zips by itself, and they hold this page, not the app. |
| `latest.json` | The version manifest the in-app update check reads. |
| `index.html`, `assets/` | The download page, served by GitHub Pages. |
| `u/` | The page an unlock link lands on. |

TapSwitch is not affiliated with Google or Oppo.
