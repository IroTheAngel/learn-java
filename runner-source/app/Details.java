package app;

import java.util.Set;
import jdk.internal.org.objectweb.asm.*;
import static jdk.internal.org.objectweb.asm.Opcodes.*;

/** Adds what the browser's Java leaves out of a crash: "/ by zero", "Index 5 out of bounds for length 3" and the line number. */
class Details {
    static void add(Runner.Built b, Set<String> own) {
        if (b.toUri().getPath().equals("/$G.class")) return;
        ClassReader in = new ClassReader(b.bytes.toByteArray());
        ClassWriter out = new ClassWriter(in, ClassWriter.COMPUTE_MAXS);
        try { rewrite(in, out); } catch (UnsupportedOperationException sealed) { return; }
        b.bytes.reset(); byte[] c = out.toByteArray(); b.bytes.write(c, 0, c.length);
    }

    private static void rewrite(ClassReader in, ClassWriter out) {
        in.accept(new ClassVisitor(ASM8, out) {
            @Override public MethodVisitor visitMethod(int access, String name, String desc, String sig, String[] ex) {
                return new MethodVisitor(ASM8, super.visitMethod(access, name, desc, sig, ex)) {
                    int line; boolean due;
                    void mark() { if (line > 0) { super.visitLdcInsn(line); super.visitFieldInsn(PUTSTATIC, "$G", "line", "I"); } }
                    void call(String m, String d) { super.visitMethodInsn(INVOKESTATIC, "$G", m, d, false); }
                    @Override public void visitLineNumber(int n, Label at) { super.visitLineNumber(n, at); if (n != line) { line = n; due = true; } }
                    /** After the stack map, which must come right behind its label. */
                    void flush() { if (due) { due = false; mark(); } }
                    @Override public void visitIntInsn(int op, int v) { flush(); super.visitIntInsn(op, v); }
                    @Override public void visitVarInsn(int op, int v) { flush(); super.visitVarInsn(op, v); }
                    @Override public void visitTypeInsn(int op, String type) { flush(); if (op == CHECKCAST && !type.equals("java/lang/Object")) { super.visitInsn(DUP); super.visitLdcInsn(Type.getObjectType(type)); call("cast", "(Ljava/lang/Object;Ljava/lang/Class;)V"); } super.visitTypeInsn(op, type); }
                    @Override public void visitFieldInsn(int op, String o, String n, String d) { flush(); super.visitFieldInsn(op, o, n, d); }
                    @Override public void visitInvokeDynamicInsn(String n, String d, Handle h, Object... x) { flush(); super.visitInvokeDynamicInsn(n, d, h, x); }
                    @Override public void visitJumpInsn(int op, Label l) { flush(); super.visitJumpInsn(op, l); }
                    @Override public void visitLdcInsn(Object v) { flush(); super.visitLdcInsn(v); }
                    @Override public void visitIincInsn(int v, int by) { flush(); super.visitIincInsn(v, by); }
                    @Override public void visitTableSwitchInsn(int a, int b, Label d, Label... l) { flush(); super.visitTableSwitchInsn(a, b, d, l); }
                    @Override public void visitLookupSwitchInsn(Label d, int[] k, Label[] l) { flush(); super.visitLookupSwitchInsn(d, k, l); }
                    @Override public void visitMultiANewArrayInsn(String d, int n) { flush(); super.visitMultiANewArrayInsn(d, n); }
                    @Override public void visitMethodInsn(int op, String owner, String m, String d, boolean itf) {
                        flush();
                        if (owner.equals("java/lang/System") && m.equals("exit")) { call("exit", d); return; }
                        super.visitMethodInsn(op, owner, m, d, itf);
                        if (!owner.equals("$G")) mark();
                    }
                    @Override public void visitInsn(int op) {
                        flush();
                        if (op == IDIV || op == IREM) { super.visitInsn(DUP); call("z", "(I)V"); }
                        else if (op == LDIV || op == LREM) { super.visitInsn(DUP2); call("z", "(J)V"); }
                        else if (op >= IALOAD && op <= SALOAD) { super.visitInsn(DUP2); call("at", "(Ljava/lang/Object;I)V"); }
                        else if (op >= IASTORE && op <= SASTORE) {
                            call("st", new String[] { "([III)V", "([JIJ)V", "([FIF)V", "([DID)V", "([Ljava/lang/Object;ILjava/lang/Object;)V", "(Ljava/lang/Object;II)V", "([CII)V", "([SII)V" }[op - IASTORE]);
                            return;
                        }
                        super.visitInsn(op);
                    }
                };
            }
        }, 0);
    }
}
