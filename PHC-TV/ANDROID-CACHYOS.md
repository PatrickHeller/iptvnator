# Android-Emulator auf CachyOS

## Android Studio installieren

Android Studio ist auf CachyOS derzeit nicht als offizielles Paket verfügbar; der Arch-Weg ist das AUR-Paket `android-studio`. Wenn `paru` eingerichtet ist:

```bash
paru -S android-studio
```

Prüfe vor der Installation das PKGBUILD und die angezeigten Abhängigkeiten. Alternativ kannst du Android Studio direkt von Google als Linux-TAR.GZ beziehen und nach Googles Installationsanleitung entpacken.

## SDK und Emulator einrichten

1. Android Studio starten.
2. Den Setup Wizard ausführen.
3. Android SDK, Android SDK Platform-Tools und Android Emulator installieren.
4. Unter Tools → Device Manager ein virtuelles Pixel-Gerät anlegen.
5. Ein x86_64-Systemimage verwenden, sofern dein Rechner x86_64 nutzt.

## KVM-Beschleunigung prüfen

Der Linux-Emulator nutzt KVM zur Hardwarebeschleunigung. Prüfe CPU-Virtualisierung und Gerät:

```bash
grep -E -c '(vmx|svm)' /proc/cpuinfo
ls -l /dev/kvm
```

Der erste Befehl sollte einen Wert größer als null liefern. Wenn `/dev/kvm` vorhanden ist, prüfe die Gruppenzugehörigkeit:

```bash
getent group kvm
```

Falls die Gruppe existiert und dein Benutzer noch nicht Mitglied ist:

```bash
sudo usermod -aG kvm "$USER"
```

Danach vollständig abmelden und wieder anmelden. Falls `/dev/kvm` fehlt, muss Virtualisierung im UEFI/BIOS aktiviert und geprüft werden, ob das Kernel-KVM-Modul geladen ist.

## PHC-TV installieren

Nach einem erfolgreichen GitHub-Actions-Build die APK aus dem Actions-Artefakt herunterladen. Emulator starten und im Terminal ausführen:

```bash
adb devices
adb install -r phc-tv-android-*.apk
```

Wenn mehrere Geräte angezeigt werden, die Seriennummer mit `adb -s SERIAL install -r DATEI.apk` angeben.

## Hinweise

- Android Studio und Emulator benötigen zusammen mindestens etwa 16 GB freien Speicherplatz; 32 GB sind komfortabler.
- Google nennt 16 GB RAM als Minimum für Studio plus Emulator und empfiehlt 32 GB oder mehr.
- Für den ersten Test reicht ein einzelnes virtuelles Gerät.
- Die App-ID lautet `de.phc.tv`; PHC-TV wird getrennt von IPTVnator installiert.
- Ein erfolgreicher APK-Build wurde noch nicht bestätigt. Diese Anleitung beschreibt die Einrichtung, nicht einen bereits durchgeführten Test.

## Quellen

- Google Android Studio Installation: https://developer.android.com/studio/install
- Google Emulator-Hardwarebeschleunigung: https://developer.android.com/studio/run/emulator-acceleration
- Arch Linux Android: https://wiki.archlinux.org/title/Android
- CachyOS AUR-Hinweise: https://wiki.cachyos.org/configuration/post_install_setup/
