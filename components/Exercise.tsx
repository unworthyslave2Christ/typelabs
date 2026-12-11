"use client";
import { useRef, useState } from "react";
import Editor, { type OnMount, type BeforeMount } from "@monaco-editor/react";
import type { Lesson, InlineExercise, Solution, Reasoning, ExerciseType } from "@/lib/lessons";

export default function ExerciseBox({ lesson, inlineExercise }: { lesson: Lesson; inlineExercise?: InlineExercise }) {
  const [code, setCode] = useState(lesson.codeExample);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [hintIndex, setHintIndex] = useState(0);
  const [showReasoning, setShowReasoning] = useState(false);
  const ed = useRef<Parameters<OnMount>[0] | null>(null);
  const mon = useRef<Parameters<OnMount>[1] | null>(null);

  const before: BeforeMount = (m) =>
    m.languages.typescript.typescriptDefaults.setCompilerOptions({ strict: true, target: m.languages.typescript.ScriptTarget.ES2020, noEmit: true, lib: ["es2020", "dom"] });

  async function check() {
    try {
      const model = ed.current!.getModel()!;
      const worker = await mon.current!.languages.typescript.getTypeScriptWorker();
      const diags = await (await worker(model.uri)).getSemanticDiagnostics(model.uri.toString());
      if (diags.length) {
        const m = diags[0].messageText;
        return setResult({ ok: false, msg: "Type error: " + (typeof m === "string" ? m : m.messageText) });
      }
      const ts = (await import("typescript")).default;
      const js = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2020 } }).outputText;
      const out = new Function(`${js}\n${inlineExercise?.solution.code || ""}`)(); // runs in the learner's own browser
      if (out === true) {
        setResult({ ok: true, msg: "Correct. Progress saved." });
        fetch("/api/progress", { method: "POST", body: JSON.stringify({ slug: lesson.id }) });
      } else setResult({ ok: false, msg: String(out) });
    } catch (e) { setResult({ ok: false, msg: (e as Error).message }); }
  }

  function nextHint() {
    setHintIndex(prev => {
      if (prev >= (inlineExercise?.hintStages?.length || 0) - 1) return prev;
      return prev + 1;
    });
  }

  function reset() {
    setCode(lesson.codeExample);
    setResult(null);
    setHintIndex(0);
    setShowReasoning(false);
  }

  return (
    <section className="lab">
      <p><strong>Try it.</strong> {inlineExercise?.prompt || lesson.chapterExercise?.prompt || ""}</p>
      <Editor
        height="240px"
        language="typescript"
        theme="vs-dark"
        value={code}
        beforeMount={before}
        onMount={(e, m) => { ed.current = e; mon.current = m; }}
        onChange={(v) => setCode(v ?? "")}
        options={{ minimap: { enabled: false }, fontSize: 15, scrollBeyondLastLine: false, tabSize: 2 }}
      />
      <div className="row">
        <button onClick={check}>Check answer</button>
        <button className="ghost" onClick={() => reset()}>Reset</button>
        {inlineExercise && hintIndex >= 0 && <button className="ghost" onClick={nextHint}>Hint {hintIndex + 1}/{inlineExercise.hintStages.length}</button>}
        {showReasoning && <pre>{inlineExercise?.reasoning?.explanation || ""}</pre>}
        {result && <span role="status" className={result.ok ? "pass" : "fail"}>{result.msg}</span>}
      </div>
    </section>
  );
}