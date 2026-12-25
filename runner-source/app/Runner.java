package app;

import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.atomic.AtomicReference;
import javax.tools.*;
import com.sun.tools.javac.tree.*;
import com.sun.tools.javac.tree.JCTree.*;
import com.sun.tools.javac.util.Names;
import javax.tools.JavaFileObject.Kind;

/** Compiles one Java text in memory with javac and runs its Main class. Made for a JVM inside a web page. */
public class Runner {
    static final int MAX_OUTPUT = 60_000;
    static final Map<String, List<Stub>> PACKAGES = new HashMap<>();
    static byte[] blob;
    /** The compiler keeps the first one it gets, so there is only one. */
    static final Files FILES = new Files();

    /** A class file of the Java library, as the compiler sees it. */
    static class Stub extends SimpleJavaFileObject {
        final String name; final int at, size;
        Stub(String name, int at, int size) {
            super(URI.create("lib:///" + name.replace('.', '/') + ".class"), Kind.CLASS);
            this.name = name; this.at = at; this.size = size;
        }
        @Override public InputStream openInputStream() { return new ByteArrayInputStream(blob, at, size); }
    }

    static class Source extends SimpleJavaFileObject {
        final String text;
        Source(String name, String text) { super(URI.create("string:///" + name + ".java"), Kind.SOURCE); this.text = text; }
        @Override public CharSequence getCharContent(boolean ignore) { return text; }
    }

    static class Built extends SimpleJavaFileObject {
        final ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        Built(String name) { super(URI.create("mem:///" + name.replace('.', '/') + ".class"), Kind.CLASS); }
        @Override public OutputStream openOutputStream() { return bytes; }
    }

    static final JavaFileManager.Location BASE = new JavaFileManager.Location() {
        public String getName() { return "SYSTEM_MODULES[java.base]"; }
        public boolean isOutputLocation() { return false; }
    };

    /** Shows javac one module, java.base, that lives in memory. */
    static class Files implements JavaFileManager {
        Map<String, Built> built = new LinkedHashMap<>();
        public ClassLoader getClassLoader(Location l) { return Runner.class.getClassLoader(); }
        public Iterable<JavaFileObject> list(Location l, String pack, Set<Kind> kinds, boolean deep) {
            return l == BASE && kinds.contains(Kind.CLASS) ? new ArrayList<>(PACKAGES.getOrDefault(pack, List.of())) : List.of();
        }
        public String inferBinaryName(Location l, JavaFileObject f) { return f instanceof Stub s ? s.name : null; }
        public boolean isSameFile(FileObject a, FileObject b) { return a.toUri().equals(b.toUri()); }
        public boolean handleOption(String o, Iterator<String> rest) { return false; }
        public int isSupportedOption(String o) { return -1; }
        public boolean hasLocation(Location l) { return l == BASE || l == StandardLocation.CLASS_OUTPUT || l == StandardLocation.SYSTEM_MODULES || l == StandardLocation.CLASS_PATH; }
        public JavaFileObject getJavaFileForInput(Location l, String name, Kind kind) {
            if (l != BASE || kind != Kind.CLASS) return null;
            int dot = name.lastIndexOf('.');
            for (Stub s : PACKAGES.getOrDefault(dot < 0 ? "" : name.substring(0, dot), List.of())) if (s.name.equals(name)) return s;
            return null;
        }
        public JavaFileObject getJavaFileForOutput(Location l, String name, Kind kind, FileObject near) {
            Built b = new Built(name); built.put(name, b); return b;
        }
        public FileObject getFileForInput(Location l, String p, String n) { return null; }
        public FileObject getFileForOutput(Location l, String p, String n, FileObject near) { return null; }
        public Location getLocationForModule(Location l, String module) { return l == StandardLocation.SYSTEM_MODULES && module.equals("java.base") ? BASE : null; }
        public Location getLocationForModule(Location l, JavaFileObject f) { return f instanceof Stub ? BASE : null; }
        public String inferModuleName(Location l) { return l == BASE ? "java.base" : null; }
        public Iterable<Set<Location>> listLocationsForModules(Location l) { return l == StandardLocation.SYSTEM_MODULES ? List.of(Set.of(BASE)) : List.of(); }
        public boolean contains(Location l, FileObject f) { return l == BASE && f instanceof Stub; }
        public void flush() { }
        public void close() { }
    }

    static synchronized void load() throws IOException {
        if (blob != null) return;
        try (DataInputStream in = new DataInputStream(new BufferedInputStream(Runner.class.getResourceAsStream("/lib.bin"), 1 << 16))) {
            int n = in.readInt(), at = 0;
            for (int i = 0; i < n; i++) {
                String name = in.readUTF(); int size = in.readInt(), dot = name.lastIndexOf('.');
                PACKAGES.computeIfAbsent(dot < 0 ? "" : name.substring(0, dot), k -> new ArrayList<>()).add(new Stub(name, at, size));
                at += size;
            }
            byte[] all = new byte[at]; in.readFully(all); blob = all;
        }
    }

    /** One warm compiler for all programs. Making new ones breaks the browser's Java after about 67 of them. */
    static final com.sun.tools.javac.api.JavacTaskPool POOL = new com.sun.tools.javac.api.JavacTaskPool(1);

    /** null when it compiled, or the errors, one per "Line N: message". */
    static String compile(String code, Files files) throws IOException {
        load();
        DiagnosticCollector<JavaFileObject> found = new DiagnosticCollector<>();
        StringWriter log = new StringWriter();
        boolean good = POOL.getTask(log, files, found, List.of("-proc:none"), null, List.of(new Source("Main", code), new Source("$G", GUARD)), t -> {
            com.sun.tools.javac.api.BasicJavacTask task = (com.sun.tools.javac.api.BasicJavacTask) t;
            com.sun.tools.javac.util.Context context = task.getContext();
            guard(task);
            boolean ok = ((JavaCompiler.CompilationTask) t).call();
            forget(context);
            return ok;
        });
        if (good) { for (Built b : files.built.values()) Details.add(b, files.built.keySet()); return null; }
        StringBuilder sb = new StringBuilder();
        for (Diagnostic<?> d : found.getDiagnostics())
            if (d.getKind() == Diagnostic.Kind.ERROR) sb.append("Line ").append(d.getLineNumber()).append(": ").append(d.getMessage(Locale.ENGLISH)).append("\n");
        if (sb.length() == 0) throw new IllegalStateException("javac: " + log);
        return sb.toString();
    }

    /** A web page has one thread for everything, so a program must look at the clock by itself. Every loop and method calls $G.t(). */
    static final String GUARD = "final class $G { static int n; static long end, last; static volatile boolean dead; static int line, code = -1; static void exit(int c) { code = c; dead = true; throw new ThreadDeath(); } static void t() { if ((++n & 1023) == 0 || dead) c(); }"
        + " static void c() { long now = System.currentTimeMillis(); if (dead || now > end) { dead = true; throw new ThreadDeath(); }"
        + " if (now - last > 200) { last = now; try { Thread.sleep(1); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } } }"
        + " static void z(int d) { if (d == 0) throw new ArithmeticException(\"/ by zero\"); } static void z(long d) { if (d == 0) throw new ArithmeticException(\"/ by zero\"); }"
        + " static void at(Object a, int i) { if (a == null) return; int n = a instanceof int[] x ? x.length : a instanceof Object[] y ? y.length : java.lang.reflect.Array.getLength(a);"
        + " if (i < 0 || i >= n) throw new ArrayIndexOutOfBoundsException(\"Index \" + i + \" out of bounds for length \" + n); }"
        + " static void cast(Object o, Class<?> c) { if (o != null && !c.isInstance(o)) throw new ClassCastException(\"class \" + o.getClass().getName() + \" cannot be cast to class \" + c.getName()); }"
        + store("int") + store("long") + store("double") + store("float") + store("char") + store("short") + store("Object")
        + " static void st(Object a, int i, int v) { at(a, i); if (a instanceof boolean[] b) b[i] = v != 0; else ((byte[]) a)[i] = (byte) v; } }";
    static String store(String type) { return " static void st(" + type + "[] a, int i, " + (type.equals("char") || type.equals("short") ? "int" : type) + " v) { at(a, i); a[i] = (" + type + ") v; }"; }

    static void guard(com.sun.tools.javac.api.BasicJavacTask task) {
        com.sun.tools.javac.util.Context c = task.getContext();
        TreeMaker make = TreeMaker.instance(c); Names names = Names.instance(c);
        task.addTaskListener(new com.sun.source.util.TaskListener() {
            @Override public void finished(com.sun.source.util.TaskEvent e) {
                if (e.getKind() != com.sun.source.util.TaskEvent.Kind.PARSE || e.getSourceFile().getName().contains("$G")) return;
                ((JCTree) e.getCompilationUnit()).accept(new TreeScanner() {
                    JCStatement tick(int at) { make.at(at); return make.Exec(make.Apply(com.sun.tools.javac.util.List.nil(), make.Select(make.Ident(names.fromString("$G")), names.fromString("t")), com.sun.tools.javac.util.List.nil())); }
                    JCStatement wrap(JCStatement s) {
                        if (s instanceof JCBlock b) { b.stats = b.stats.prepend(tick(b.pos)); return b; }
                        JCStatement t = tick(s.pos); make.at(s.pos); return make.Block(0, com.sun.tools.javac.util.List.of(t, s));
                    }
                    @Override public void visitWhileLoop(JCWhileLoop t) { super.visitWhileLoop(t); t.body = wrap(t.body); }
                    @Override public void visitDoLoop(JCDoWhileLoop t) { super.visitDoLoop(t); t.body = wrap(t.body); }
                    @Override public void visitForLoop(JCForLoop t) { super.visitForLoop(t); t.body = wrap(t.body); }
                    @Override public void visitForeachLoop(JCEnhancedForLoop t) { super.visitForeachLoop(t); t.body = wrap(t.body); }
                    @Override public void visitMethodDef(JCMethodDecl t) { super.visitMethodDef(t); if (t.body != null && t.name != names.init) wrap(t.body); }
                });
            }
        });
    }

    /** Takes this program's classes out of the shared compiler, so the next program cannot see them. */
    static void forget(com.sun.tools.javac.util.Context c) {
        com.sun.tools.javac.code.Symtab syms = com.sun.tools.javac.code.Symtab.instance(c);
        List<com.sun.tools.javac.code.Symbol.ClassSymbol> gone = new ArrayList<>();
        for (com.sun.tools.javac.code.Symbol.ClassSymbol k : syms.getAllClasses()) if (!(k.classfile instanceof Stub) && k.packge() != null && k.packge().modle == syms.unnamedModule) gone.add(k);
        for (com.sun.tools.javac.code.Symbol.ClassSymbol k : gone) {
            if (k.owner instanceof com.sun.tools.javac.code.Symbol.PackageSymbol p && p.members_field != null) p.members_field.remove(k);
            syms.removeClass(k.packge().modle, k.flatname);
        }
    }

    static class Capped extends OutputStream {
        final ByteArrayOutputStream kept = new ByteArrayOutputStream();
        @Override public synchronized void write(int b) { if (kept.size() < MAX_OUTPUT) kept.write(b); }
        @Override public synchronized void write(byte[] b, int from, int n) { int room = Math.min(n, MAX_OUTPUT - kept.size()); if (room > 0) kept.write(b, from, room); }
        synchronized String text() { return kept.toString(StandardCharsets.UTF_8); }
    }

    static class Memory extends ClassLoader {
        final Map<String, Built> built;
        Memory(Files files) { super(ClassLoader.getPlatformClassLoader()); built = files.built; }
        @Override protected Class<?> findClass(String name) throws ClassNotFoundException {
            Built b = built.get(name);
            if (b == null) throw new ClassNotFoundException(name);
            byte[] c = b.bytes.toByteArray();
            return defineClass(name, c, 0, c.length);
        }
    }

    /** The answer starts with ok, compile, error or timeout on its own line. The rest is output. */
    public static String run(String code, String input, int seconds) {
        try {
            Files files = FILES;
            files.built = new LinkedHashMap<>();
            clean(new File("."));
            String problems = compile(code, files);
            return problems != null ? "compile\n" + problems : execute(files, input, seconds);
        } catch (Throwable t) {
            StringWriter w = new StringWriter(); t.printStackTrace(new PrintWriter(w));
            return "broken\n" + w;
        }
    }

    /** Files that the last program made. Each run starts in an empty folder. Only in the browser: on a PC this would be a real folder. */
    static void clean(File folder) {
        if (!folder.getAbsolutePath().startsWith("/files")) return;
        File[] all = folder.listFiles();
        if (all != null) for (File f : all) { if (f.isDirectory()) clean(f); f.delete(); }
    }

    static String execute(Files files, String input, int seconds) throws Exception {
        Capped out = new Capped();
        PrintStream print = new PrintStream(out, true, StandardCharsets.UTF_8), oldOut = System.out, oldErr = System.err;
        InputStream oldIn = System.in;
        AtomicReference<Throwable> crash = new AtomicReference<>();
        ThreadGroup group = new ThreadGroup("program") {
            @Override public void uncaughtException(Thread t, Throwable e) { if (e instanceof ThreadDeath) return; print.print("Exception in thread \"" + t.getName() + "\" "); trace(e, print, 0); }
        };
        ClassLoader loader = new Memory(files);
        Class<?> main = loader.loadClass("Main"), g = loader.loadClass("$G");
        java.lang.reflect.Field dead = g.getDeclaredField("dead"), line = g.getDeclaredField("line"), quit = g.getDeclaredField("code"), stop = g.getDeclaredField("end"), last = g.getDeclaredField("last");
        for (java.lang.reflect.Field f : List.of(dead, quit, line, stop, last)) f.setAccessible(true);
        long end = System.currentTimeMillis() + seconds * 1000L;
        stop.setLong(null, end); last.setLong(null, System.currentTimeMillis());
        int[] at = {0};
        Thread t = new Thread(group, () -> {
            try { main.getMethod("main", String[].class).invoke(null, (Object) new String[0]); }
            catch (java.lang.reflect.InvocationTargetException e) { crash.set(e.getCause()); try { at[0] = line.getInt(null); } catch (IllegalAccessException no) { } }
            catch (Throwable e) { crash.set(e); }
        }, "main", 1 << 20);
        try {
            System.setOut(print); System.setErr(print); System.setIn(new ByteArrayInputStream(input.getBytes(StandardCharsets.UTF_8)));
            t.start();
            t.join(seconds * 1000L + 500);
            while (group.activeCount() > 0 && System.currentTimeMillis() < end) Thread.sleep(10);
            if (quit.getInt(null) != -1) { print.flush(); return (quit.getInt(null) == 0 ? "ok\n" : "error\n") + out.text(); }
            if (group.activeCount() > 0 || dead.getBoolean(null)) { dead.setBoolean(null, true); return "timeout\n" + out.text(); }
            Throwable e = crash.get();
            if (e != null) { print.print("Exception in thread \"main\" "); trace(e, print, at[0]); }
            print.flush();
            return (e == null ? "ok\n" : "error\n") + out.text();
        } finally { System.setOut(oldOut); System.setErr(oldErr); System.setIn(oldIn); }
    }

    /** Like Java's own crash report: no lines about this runner, and the line number that the browser's Java leaves out. */
    static void trace(Throwable e, PrintStream print, int line) {
        StackTraceElement[] all = e.getStackTrace();
        String first = e instanceof ArithmeticException && e.getMessage() == null && all.length > 200 ? "java.lang.StackOverflowError" : e.toString();
        print.println(first);
        int shown = 0;
        for (StackTraceElement f : all) {
            String c = f.getClassName();
            if (c.equals("$G") || c.startsWith("app.") || c.startsWith("java.lang.invoke.") || c.startsWith("java.lang.reflect.") || c.startsWith("jdk.internal.") || (c.equals("java.lang.Thread") && f.getMethodName().equals("run"))) continue;
            if (shown++ == 30) { print.println("\t..."); break; }
            boolean own = !c.startsWith("java.");
            String where = f.getLineNumber() > 0 ? f.getFileName() + ":" + f.getLineNumber() : own ? "Main.java" + (line > 0 ? ":" + line : "") : c.replaceAll(".*\\.|\\$.*", "") + ".java";
            if (own) line = 0;
            print.println("\tat " + (own ? "" : "java.base/") + c + "." + f.getMethodName() + "(" + where + ")");
        }
        if (e.getCause() != null && e.getCause() != e) { print.print("Caused by: "); trace(e.getCause(), print, 0); }
    }

    public static void main(String[] a) throws Exception {
        String h = "public class Main { public static void main(String[] a) {\n", e = "\n} }";
        String[] tests = { h + "int[] q = new int[2];\nq[5] = 1;" + e, h + "boolean[] b = new boolean[1]; b[0] = true; byte[] c = {1}; c[0] += 4; char[] d = {'a'}; d[0]++; Object[] o = {\"x\"}; String[] s = {\"y\"}; s[0] += o[0]; System.out.println(b[0] + \" \" + c[0] + d[0] + s[0]);\nint z = 0;\nSystem.out.println(5 / z);" + e,
            "class Foo { int v = 7; }\n" + h + "System.out.println(new Foo().v);" + e, h + "System.out.println(new Foo().v);" + e, "class Foo { String v = \"s\"; }\n" + h + "System.out.println(new Foo().v);" + e,
            h + "String s = null;\nSystem.out.println(s.length());" + e, h + "Object o = \"a\";\nInteger i = (Integer) o;" + e, h + "Integer.parseInt(\"x\");" + e, h + "int x = 5" + e, h + "while (true) { }" + e, h + "System.out.println(1);" + e };
        for (String t : tests) { long n = System.nanoTime(); System.out.println(run(t, "", 2).trim() + "   [" + (System.nanoTime() - n) / 1000000 + " ms]"); }
        System.exit(0);
    }
}
