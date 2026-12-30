const LONG_MEMORY_OPTION_KEYS = ['store', 'db_path', 'tenant_id', 'user_id'];

let longMemoryModule;

function loadLongMemory() {
  longMemoryModule ??= import('longmemory');
  return longMemoryModule;
}

function createOptions(options) {
  const result = {};
  for (const key of LONG_MEMORY_OPTION_KEYS) {
    if (options[key] !== undefined)
      result[key] = options[key];
  }
  return result;
}

async function createLongMemoryProvider(options = {}) {
  const { createMemory } = await loadLongMemory();
  const providerOptions = createOptions(options);
  const memory = Object.keys(providerOptions).length ? await createMemory(providerOptions) : await createMemory();
  return {
    ingest: input => memory.ingest(input),
    recall: input => memory.recall(input),
    close: () => memory.close(),
  };
}

module.exports = { createLongMemoryProvider, LONG_MEMORY_OPTION_KEYS };
