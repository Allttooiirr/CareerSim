
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

import { Shell } from '@/components/chrome';
import { bySlug } from '@/lib/data';
import { getSimulationStep } from '@/lib/simulation';
import { useCareerStore } from '@/components/providers';

export default function SimulationPage() {
  const params = useParams<{ slug: string }>();

  const career = bySlug(params.slug);
  const { update } = useCareerStore();

  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setStep(0);
    setChoice(null);
    setAnswers([]);
    setDone(false);
  }, [params.slug]);

  if (!career) {
    return (
      <Shell>
        <div className="empty-state">
          Профессия не найдена.
        </div>
      </Shell>
    );
  }

  // Сохраняем проверенное значение для TypeScript.
  const selectedCareer = career;

  const task = getSimulationStep(selectedCareer, step);

  const feedback =
    choice === null
      ? null
      : {
          score: task.scores[choice],
          feedback: task.feedback[choice],
        };

  function next() {
    if (choice === null) return;

    const nextAnswers = [...answers, choice];

    setAnswers(nextAnswers);

    if (step >= 2) {
      const total = nextAnswers.reduce((sum, answer, index) => {
        const simulationStep = getSimulationStep(
          selectedCareer,
          index
        );

        return sum + simulationStep.scores[answer];
      }, 0);

      update((state) => ({
        ...state,
        attempts: [
          ...state.attempts,
          {
            slug: selectedCareer.slug,
            score: Math.round((total / 30) * 100),
            completedAt: new Date().toISOString(),
            answers: nextAnswers.map(String),
          },
        ],
      }));

      setDone(true);
    } else {
      setStep((current) => current + 1);
      setChoice(null);
    }
  }

  function restart() {
    setStep(0);
    setChoice(null);
    setAnswers([]);
    setDone(false);
  }

  const totalScore = answers.reduce((sum, answer, index) => {
    const simulationStep = getSimulationStep(
      selectedCareer,
      index
    );

    return sum + simulationStep.scores[answer];
  }, 0);

  const finalScore = Math.round((totalScore / 30) * 100);

  const strongDecisions = answers.filter((answer, index) => {
    const simulationStep = getSimulationStep(
      selectedCareer,
      index
    );

    return simulationStep.scores[answer] >= 8;
  }).length;

  return (
    <Shell>
      <div className="simulation-shell">
        <div className="sim-top">
          <Link href={`/careers/${selectedCareer.slug}`}>
            <ArrowLeft size={14} />
            BACK TO ROLE
          </Link>

          <span>
            {selectedCareer.number} /{' '}
            {selectedCareer.domain.toUpperCase()}
          </span>

          <span>DEMO SIMULATION</span>
        </div>

        {!done ? (
          <>
            <div className="progress-track">
              <span
                style={{
                  width: `${((step + 1) / 3) * 100}%`,
                }}
              />
            </div>

            <div className="manager">
              <div className="manager-avatar">M</div>

              <div>
                <strong>
                  Ваш виртуальный руководитель · Мария
                </strong>

                <p>
                  Привет! Сегодня ты попробуешь себя в роли{' '}
                  {selectedCareer.name}. Я расскажу контекст,
                  а ты выберешь, как действовать. Здесь нет
                  единственного универсального рецепта — мы
                  оцениваем качество подхода.
                </p>
              </div>
            </div>

            <div className="task-kicker">
              ASSIGNMENT 0{step + 1} / 03
            </div>

            <h1>{task.title}</h1>

            <p className="task-copy">{task.prompt}</p>

            <div className="answer-list">
              {task.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={
                    choice === index
                      ? 'answer-option chosen'
                      : 'answer-option'
                  }
                  onClick={() => setChoice(index)}
                >
                  <b>0{index + 1}</b>
                  {option}
                </button>
              ))}
            </div>

            {feedback && (
              <div className="feedback">
                <strong>
                  {feedback.score >= 8
                    ? 'Good judgement.'
                    : feedback.score >= 4
                      ? 'A useful start.'
                      : 'Consider another angle.'}
                </strong>

                <br />

                {feedback.feedback}
              </div>
            )}

            <div className="sim-controls">
              <span
                className="subtle"
                style={{ font: '10px var(--mono)' }}
              >
                STEP {step + 1} OF 3
              </span>

              <button
                type="button"
                className="button-primary"
                disabled={choice === null}
                onClick={next}
              >
                {step === 2
                  ? 'Завершить и увидеть результат'
                  : 'Следующий шаг'}

                <ArrowRight size={15} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="task-kicker">
              SIMULATION COMPLETE /{' '}
              {selectedCareer.name.toUpperCase()}
            </div>

            <h1>One experience richer.</h1>

            <p className="task-copy">
              Ты прошёл учебный сценарий. Результат показывает,
              как ты справился именно с этим кейсом, а не
              определяет твою пригодность к профессии.
            </p>

            <div className="result-score">
              {finalScore}
              <small> / 100</small>
            </div>

            <div className="result-grid">
              <div className="result-stat">
                <strong>{strongDecisions}/3</strong>
                <span>STRONG DECISIONS</span>
              </div>

              <div className="result-stat">
                <strong>{answers.length}</strong>
                <span>STEPS COMPLETED</span>
              </div>

              <div className="result-stat">
                <strong>+1</strong>
                <span>EXPERIENCE</span>
              </div>
            </div>

            <h3 style={{ fontWeight: 500 }}>
              Your feedback
            </h3>

            {answers.map((answer, index) => {
              const result = getSimulationStep(
                selectedCareer,
                index
              );

              const score = result.scores[answer];

              return (
                <div className="feedback" key={index}>
                  <strong>
                    Step 0{index + 1} ·{' '}
                    {score >= 8
                      ? 'Strong approach'
                      : score >= 4
                        ? 'Room to develop'
                        : 'Alternative to consider'}
                  </strong>

                  <br />

                  {result.feedback[answer]}
                </div>
              );
            })}

            <div className="sim-controls">
              <button
                type="button"
                className="button-quiet"
                onClick={restart}
              >
                <RotateCcw size={14} />
                Пройти ещё раз
              </button>

              <Link
                href="/dashboard"
                className="button-primary"
              >
                Мой прогресс
                <CheckCircle2 size={15} />
              </Link>
            </div>
          </>
        )}
      </div>
    </Shell>
  );
}

