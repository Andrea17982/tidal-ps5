set -eu
source /etc/profile.d/ps5-sdk.sh
export HOME=/tmp
mkdir /tmp/poc
cp -r /in/build/browser/source/poc/. /tmp/poc/
cd /tmp/poc
find . -type f \( -name '*.sh' -o -name Makefile -o -name '*.py' \) -exec sed -i 's/\r$//' {} +
sed -i 's|^rsync -a .*|mkdir -p "$R/browser"; cp -r "$poc/browser/." "$R/browser/"|; /--exclude .*title\/art/d; s/ 2>\&1 | { grep.*/ >\/out\/compile.log 2>\&1/' browser-rn/build-rn.sh
sed -i 's|$(HB)/lib/libbrotlidec.a $(HB)/lib/libbrotlicommon.a |$(HB)/lib/libzstd.a |' browser/Makefile
sed -i 's|/user/homebrew/browserps5-rn/data"|/user/homebrew/browserps5-rn/signal-data"|g; s|#define UPDATES_ON 1|// updates handled by BrowserPS5|; /home_open(void) {/,/^}/c\home_open(void) { load_url("file:///data/homebrew/" TITLE_ID "/signal.html"); leave_bar(); }' browser/main.cpp
sed -i 's/s->welcomed = 0/s->welcomed = 1/; s/s->logins = 1/s->logins = 0/' browser/settings.c
export RN_ID=PPSA97386 RN_WEBKIT_BUILD=/in/build/browser/sdk EXTRA_MAKE="-j6 ENGINE_PLUS=1 ENGINE_DIR=full"
bash browser-rn/build-rn.sh
cp /tmp/browserps5-build/rn/browser/browser_gpu.elf /out/signal-ui.elf
