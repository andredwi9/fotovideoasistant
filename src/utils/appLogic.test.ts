import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAppProgress,
  calculateExposureMetrics,
  calculateRubricResult,
  calculateTotalDuration,
  convertShotsToStoryboardFrames,
  evaluateComposition,
  exportShotListToCsv,
  generateContentIdea,
  generateDefaultShotList,
  scoreQuizAttempt,
  shuffleQuestions,
} from './calculations';

test('calculateExposureMetrics detects balanced, underexposure, and overexposure accurately', () => {
  const balanced = calculateExposureMetrics(200, 125, 4.0);
  assert.equal(balanced.status, 'Balanced Exposure');
  assert.equal(balanced.evDelta, 0);
  assert.equal(balanced.noiseOpacity, 0);

  const under = calculateExposureMetrics(100, 1000, 11);
  assert.equal(under.status, 'Underexposure');
  assert.ok(under.evDelta < -0.9);
  assert.ok(under.brightnessCss < 0.7);

  const over = calculateExposureMetrics(3200, 15, 1.8);
  assert.equal(over.status, 'Overexposure');
  assert.ok(over.evDelta > 0.9);
  assert.ok(over.noiseOpacity > 0.3);
  assert.ok(over.motionBlurPx > 2);
  assert.ok(over.backgroundBlurPx > 5);
});

test('evaluateComposition rewards exact Rule of Thirds and Center placements', () => {
  const rotGood = evaluateComposition(33.3, 33.3, 'rule-of-thirds');
  assert.equal(rotGood.quality, 'Sangat Baik');
  assert.ok(rotGood.score >= 90);

  const rotOff = evaluateComposition(5, 5, 'rule-of-thirds');
  assert.equal(rotOff.quality, 'Perlu Penyesuaian');

  const centerGood = evaluateComposition(50, 50, 'center');
  assert.equal(centerGood.quality, 'Sangat Baik');

  const goldenGood = evaluateComposition(61.8, 38.2, 'golden-ratio');
  assert.equal(goldenGood.quality, 'Sangat Baik');
});

test('calculateRubricResult applies exact weighted formula sum((rating/5)*weight)', () => {
  // All 5/5 -> 100 Excellent
  const perfectPhoto = calculateRubricResult('photo', {
    komposisi: 5,
    pencahayaan: 5,
    ketajaman: 5,
    angle: 5,
    storytelling: 5,
    kelengkapan: 5,
  });
  assert.equal(perfectPhoto.finalScore, 100);
  assert.equal(perfectPhoto.category, 'Excellent');

  // Mixed photo: 4/5*25=20, 4/5*20=16, 3/5*20=12, 5/5*15=15, 4/5*15=12, 5/5*5=5 => 80 Very Good
  const mixedPhoto = calculateRubricResult('photo', {
    komposisi: 4,
    pencahayaan: 4,
    ketajaman: 3,
    angle: 5,
    storytelling: 4,
    kelengkapan: 5,
  });
  assert.equal(mixedPhoto.finalScore, 80);
  assert.equal(mixedPhoto.category, 'Very Good');
  assert.ok(mixedPhoto.improvements.some((i) => i.includes('Ketajaman')));

  // Low video -> Needs Improvement (<60)
  const lowVideo = calculateRubricResult('video', {
    komposisi_framing: 2,
    pencahayaan_fokus: 2,
    variasi_shot: 2,
    kreativitas_cerita: 2,
    stabilisasi_audio: 2,
    editing_kelengkapan: 2,
  });
  assert.equal(lowVideo.finalScore, 40);
  assert.equal(lowVideo.category, 'Needs Improvement');
});

test('shot list duration, CSV export, and storyboard bridge work seamlessly', () => {
  const shots = generateDefaultShotList({
    title: 'Dokumentasi Pelatihan Fatayat NU Waru',
    theme: 'Pelatihan Fotografi',
    location: 'Aula Kecamatan Waru',
    durationSec: 30,
    sceneCount: 5,
  });
  assert.equal(shots.length, 5);
  const total = calculateTotalDuration(shots);
  assert.ok(total >= 15);

  const csv = exportShotListToCsv('Pelatihan, Waru', shots);
  assert.ok(csv.includes('"Pelatihan, Waru"'));
  assert.equal(csv.split('\n').length, 6);

  const frames = convertShotsToStoryboardFrames(shots);
  assert.equal(frames.length, 5);
  assert.equal(frames[0].sceneNumber, 1);
  assert.equal(frames[0].shotSize, shots[0].shotSize);
});

test('generateContentIdea produces complete 5W+1H output and rotates variants', () => {
  const input = {
    category: 'Pelatihan' as const,
    theme: 'Pelatihan Fotografi PAC Fatayat NU Waru',
    audience: 'Anggota Fatayat NU dan pelaku UMKM',
    platform: 'Instagram Reels',
    duration: '30 detik',
    goal: 'Edukasi',
    style: 'Hangat & Informatif',
  };
  const v0 = generateContentIdea(input, 0);
  const v1 = generateContentIdea(input, 1);

  assert.notEqual(v0.title, v1.title);
  assert.notEqual(v0.hook, v1.hook);
  assert.ok(v0.plan5W1H.what.includes('Pelatihan Fotografi'));
  assert.ok(v0.hashtags.length >= 4);
});

test('calculateAppProgress and scoreQuizAttempt compute exact percentages', () => {
  const progress = calculateAppProgress(
    {
      completedLessons: ['p-1', 'p-2', 'v-1', 'p-1'], // duplicate ignored
      practicePhotoStatus: {
        t1: { completed: true },
        t2: { completed: true },
      },
      practiceVideoChecklist: {
        c1: true,
        c2: false,
      },
    },
    6,
    4,
    5,
    5
  );
  assert.equal(progress.completedLessonsCount, 3);
  assert.equal(progress.learningPercent, 30);
  assert.equal(progress.completedPracticeCount, 3);
  assert.equal(progress.practicePercent, 30);

  const sampleQuestions = [
    { id: 'q1', correctIndex: 1, category: 'Fotografi' as const },
    { id: 'q2', correctIndex: 0, category: 'Fotografi' as const },
    { id: 'q3', correctIndex: 2, category: 'Videografi' as const },
    { id: 'q4', correctIndex: 3, category: 'Videografi' as const },
  ];
  const shuffled = shuffleQuestions(sampleQuestions, () => 0.5);
  assert.equal(shuffled.length, 4);

  const scored = scoreQuizAttempt(sampleQuestions, { q1: 1, q2: 2, q3: 2, q4: 3 });
  assert.equal(scored.correct, 3);
  assert.equal(scored.score, 75);
  assert.equal(scored.photoCorrect, 1);
  assert.equal(scored.videoCorrect, 2);
});
