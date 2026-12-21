#!/bin/zsh
# Q=theme=light ./shot.sh … for light theme.
# Usage: ./shot.sh <slideNumber> [step|99] [file.html] [out.png]  -> headless 1600x900 screenshot + console errors
N=$1; S=${2:-99}; F=${3:-index.html}; DIR=$(cd $(dirname $0) && pwd); OUT=${4:-$DIR/shots/${F%.html}-s$N-$S.png}
TMP=$(mktemp -d)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1600,900 --virtual-time-budget=5000 --enable-logging=stderr --v=0 \
  --user-data-dir=$TMP --screenshot="$OUT" "file://$DIR/$F?static${Q:+&$Q}#$N.$S" 2>&1 | grep -E "CONSOLE|Uncaught" | head -20
rm -rf $TMP; echo "shot: $OUT"
