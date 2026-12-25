set -e
cd "$(dirname "$0")"
X="--add-exports jdk.compiler/com.sun.tools.javac.api=ALL-UNNAMED --add-exports jdk.compiler/com.sun.tools.javac.tree=ALL-UNNAMED --add-exports jdk.compiler/com.sun.tools.javac.util=ALL-UNNAMED --add-exports jdk.compiler/com.sun.tools.javac.code=ALL-UNNAMED --add-exports java.base/jdk.internal.org.objectweb.asm=ALL-UNNAMED"
javac -nowarn $X -d build/cls src/app/*.java
cp build/lib.bin build/cls/; cp -r build/cls/* build/jar/; (cd build/jar && jar cf ../../site/runner.jar .)
java $X -cp build/cls app.Runner
