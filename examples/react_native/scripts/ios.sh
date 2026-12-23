#!/usr/bin/env bash
set -e

[[ " $* " == *" --open "* || " $* " == *" -o "* ]] &&
    open ios/IDV.xcodeproj ||
    npx expo run:ios --device --no-bundler "$@"
