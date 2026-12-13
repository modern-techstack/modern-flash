import { gsap } from 'gsap';
import type { ActionScriptOptions } from '../types';

export function pingpongActionScript({
  target,
  onComplete,
  speed = 1,
}: ActionScriptOptions) {
  const isStage =
    target.getAttribute('data-stage') === 'true' ||
    target.classList.contains('flash-stage');
  const stage = isStage
    ? target
    : target.closest<HTMLElement>('[data-stage="true"], .flash-stage');
  const ballTarget = isStage
    ? (target.querySelector<HTMLElement>('[data-movie-target="pingpong"]') ??
        (target.firstElementChild as HTMLElement | null) ??
        target)
    : target;

  const stageWidth =
    stage?.getBoundingClientRect().width ||
    stage?.clientWidth ||
    Number.parseFloat(stage?.style.width || '') ||
    400;
  const stageHeight =
    stage?.getBoundingClientRect().height ||
    stage?.clientHeight ||
    Number.parseFloat(stage?.style.height || '') ||
    200;
  const ball = ballTarget.firstElementChild as HTMLElement | null;
  const ballSize =
    ballTarget.getBoundingClientRect().height ||
    Number.parseFloat(ballTarget.style.height || '') ||
    ball?.getBoundingClientRect().height ||
    Number.parseFloat(ball?.style.height || '') ||
    56;
  const startX = -stageWidth / 2 - ballSize / 2 - 12;
  const endX = stageWidth / 2 - ballSize / 2;
  const startY = -stageHeight / 2 - ballSize / 2 - 8;
  const floor = stageHeight / 2 - ballSize / 2;
  const bounceHeight = Math.max(0, stageHeight - ballSize);
  const totalDuration = 3.6;

  const tl = gsap.timeline({
    repeat: 0,
    onComplete,
  });

  tl.timeScale(speed);

  gsap.set(ballTarget, {
    x: startX,
    y: startY,
    scaleX: 0.96,
    scaleY: 1.04,
    opacity: 1,
    transformOrigin: '50% 100%',
  });

  if (ball) {
    gsap.set(ball, {
      rotation: 0,
      transformOrigin: '50% 50%',
    });
  }

  const moveTl = gsap.timeline();
  moveTl.fromTo(
    ballTarget,
    {
      x: startX,
      opacity: 1,
    },
    {
      x: endX,
      duration: totalDuration,
      ease: 'power2.out',
    },
  );

  const bounceTl = gsap.timeline();
  bounceTl
    .fromTo(
      ballTarget,
      { y: startY, scaleX: 0.96, scaleY: 1.04 },
      {
        y: floor,
        scaleX: 0.96,
        scaleY: 1.04,
        duration: 0.7,
        ease: 'power2.in',
      },
    )
    .to(ballTarget, {
      scaleX: 1.28,
      scaleY: 0.72,
      duration: 0.04,
      ease: 'power1.out',
    })
    .to(ballTarget, {
      scaleX: 0.95,
      scaleY: 1.05,
      y: floor - bounceHeight * 0.48,
      duration: 0.36,
      ease: 'power2.out',
    })
    .to(ballTarget, {
      scaleX: 0.98,
      scaleY: 1.02,
      y: floor,
      duration: 0.34,
      ease: 'power2.in',
    })
    .to(ballTarget, {
      scaleX: 1.16,
      scaleY: 0.84,
      duration: 0.035,
      ease: 'power1.out',
    })
    .to(ballTarget, {
      scaleX: 0.98,
      scaleY: 1.02,
      y: floor - bounceHeight * 0.22,
      duration: 0.25,
      ease: 'power2.out',
    })
    .to(ballTarget, {
      scaleX: 1,
      scaleY: 1,
      y: floor,
      duration: 0.23,
      ease: 'power2.in',
    })
    .to(ballTarget, {
      scaleX: 1.08,
      scaleY: 0.92,
      duration: 0.03,
      ease: 'power1.out',
    })
    .to(ballTarget, {
      scaleX: 1,
      scaleY: 1,
      y: floor - bounceHeight * 0.09,
      duration: 0.17,
      ease: 'power2.out',
    })
    .to(ballTarget, {
      scaleX: 1,
      scaleY: 1,
      y: floor,
      duration: 0.16,
      ease: 'power2.in',
    })
    .to(ballTarget, {
      scaleX: 1.03,
      scaleY: 0.97,
      duration: 0.025,
      ease: 'power1.out',
    })
    .to(ballTarget, {
      scaleX: 1,
      scaleY: 1,
      y: floor - bounceHeight * 0.025,
      duration: 0.1,
      ease: 'power2.out',
    })
    .to(ballTarget, {
      scaleX: 1,
      scaleY: 1,
      y: floor,
      duration: 0.09,
      ease: 'power2.in',
    });

  tl.add(moveTl, 0);
  tl.add(bounceTl, 0);

  if (ball) {
    const spinTl = gsap.timeline();
    spinTl.fromTo(
      ball,
      { rotation: 0 },
      {
        rotation: 540,
        duration: totalDuration,
        ease: 'power2.out',
      },
    );
    tl.add(spinTl, 0);
  }

  return tl;
}

export default pingpongActionScript;
