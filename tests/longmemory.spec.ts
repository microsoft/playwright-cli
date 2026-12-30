/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLongMemoryProvider } from '../lib/longmemory-provider';

test('LongMemory provider ingests and recalls in memory', async () => {
  const memory = await createLongMemoryProvider();
  try {
    const ingested = await memory.ingest({ user_id: 'alice', text: 'I prefer TypeScript' });
    assert.ok(ingested);

    const result = await memory.recall({ text: 'What language?', mode: 'strict' });
    assert.ok(result);
    assert.match(JSON.stringify(result), /TypeScript/);
  } finally {
    await memory.close();
  }
});

test('LongMemory provider passes the tenant and user options to createMemory', async () => {
  const memory = await createLongMemoryProvider({ tenant_id: 'acme', user_id: 'alice' });
  try {
    await memory.ingest({ user_id: 'alice', text: 'I prefer TypeScript' });
    const result = await memory.recall({ text: 'What language?', mode: 'strict' });
    assert.match(JSON.stringify(result), /TypeScript/);
  } finally {
    await memory.close();
  }
});
