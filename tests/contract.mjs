// 公开类型契约：把 tests/contract.ts 暂放到消费工程内，用严格 tsc 检查已安装的
// @vunojs-ui/vue 声明（Vue 3.5.46）。两个 @ts-expect-error 若不再报错会以 TS2578 失败。
import { copyFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const lab = process.cwd();
const target = resolve(lab, "apps/vue/__contract_check__.ts");
copyFileSync(resolve(lab, "tests/contract.ts"), target);
try {
  const tsc = resolve(lab, "node_modules/typescript/bin/tsc");
  const result = spawnSync(
    process.execPath,
    [
      tsc,
      "--strict",
      "--noEmit",
      "--module",
      "ESNext",
      "--moduleResolution",
      "bundler",
      "--target",
      "ES2022",
      "--skipLibCheck",
      target,
    ],
    { cwd: lab, encoding: "utf8" },
  );
  if (result.status !== 0) {
    console.error(result.stdout || "");
    console.error(result.stderr || "");
    process.exitCode = 1;
  } else {
    console.log("Public type contract passed: multiple/range discriminated props and callbacks");
  }
} finally {
  rmSync(target, { force: true });
}
