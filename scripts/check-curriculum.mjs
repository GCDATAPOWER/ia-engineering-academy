import assert from 'node:assert/strict';
import { modules, lessonCount } from '../src/curriculum.ts';

const expected = [10, 16, 7, 7, 8, 10, 8];
assert.equal(modules.length, 7, 'must include seven modules');
assert.equal(lessonCount, 66, 'must include 66 lessons');
assert.deepEqual(modules.map((m) => m.lessons.length), expected);
assert.equal(new Set(modules.flatMap((m) => m.lessons.map((l) => l.id))).size, lessonCount, 'lesson ids must be unique');
for (const module of modules) {
  assert.ok(module.title && module.intro && module.project, 'module requires title, introduction, and project');
  assert.ok(module.refs.length > 0 && module.refs.every((url) => url.startsWith('https://')), 'module references must use HTTPS');
  for (const lesson of module.lessons) {
    for (const field of ['title', 'objective', 'explanation', 'example', 'dafne', 'commonMistake', 'practice']) {
      assert.ok(lesson[field]?.trim(), module.title + '/' + lesson.title + ' missing ' + field);
    }
    assert.ok(lesson.minutes > 0, 'lesson duration must be positive');
    assert.ok(lesson.refs.length > 0, 'every lesson must have references');
  }
}
console.log('Curriculum structure valid: 7 modules, 66 lessons, required fields and references.');
