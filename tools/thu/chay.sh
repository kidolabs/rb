#!/bin/zsh
# chay.sh <thư mục bài> <url> <thư mục kết quả> <bài...>
cd $1; f=$4; perl -e 'alarm 170; exec @ARGV' node $f.js $2 > $3/$f.txt 2>&1 < /dev/null; echo "$f exit=$? ok=$(grep -ci '^ok\|PASS' $3/$f.txt) hong=$(grep -c 'FAIL\|ERR\|Error' $3/$f.txt)"
