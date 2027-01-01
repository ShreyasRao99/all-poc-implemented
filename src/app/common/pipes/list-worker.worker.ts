/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const names: string[] = data;
  console.log('workerhit')

  const result = names.map((name) => slowWork(name));

  postMessage(result);
});

function slowWork(name: string): string {
  const end = performance.now() + 2;

  while (performance.now() < end) {}

  return name.toUpperCase();
}