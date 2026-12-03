#!/bin/bash
echo $1
gtar -Jv -x "$1" -f Cold*.tar.xz
