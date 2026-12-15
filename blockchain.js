for (const difficulty of [3, 4, 5]) {
  const testBlock = new Block(1, "Mining speed test");

  const start = Date.now();
  testBlock.mineBlock(difficulty);
  const end = Date.now();

  console.log(`Difficulty ${difficulty}: ${end - start} ms`);
}