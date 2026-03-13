import fs from "fs-extra";

// 원본 디렉터리 위치
const srcDirPath = "dist";

// 대상 디렉터리 위치
const dstDirPath = "../src/main/resources/static";

async function moveDir() {
  try {
    // 대상 디렉터리 삭제
    await fs.remove(dstDirPath);

    // 이동 작업 수행
    await fs.move(srcDirPath, dstDirPath, { overwrite: true });

    console.log("completed!");
  } catch (err) {
    console.error(err);
  }
}

// 실행
moveDir();
