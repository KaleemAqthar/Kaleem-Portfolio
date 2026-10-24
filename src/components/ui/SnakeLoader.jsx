import React, { useEffect, useState, useRef } from "react";

/**
 * SnakeLoader.jsx
 * Autonomous micro-Snake loader based on the 8x8 grid game mechanism.
 * The snake autonomously seeks out the apple, eats it, grows, and resets if trapped.
 * Includes timer cleanup, accessibility labels, and respects prefers-reduced-motion.
 */

const GRID_SIZE = 8;

const INITIAL_SNAKE = [
  { x: 3, y: 3 },
  { x: 2, y: 3 },
  { x: 1, y: 3 },
];

const INITIAL_FOOD = { x: 5, y: 4 };

export default function SnakeLoader({
  label = "Kaleem's AI Assistant is thinking…",
  className = "",
  size = "md", // "sm" | "md"
}) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Autonomous Snake game step
  useEffect(() => {
    if (prefersReducedMotion) return;

    const spawnFood = (currentSnake) => {
      const emptyCells = [];
      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          if (!currentSnake.some((seg) => seg.x === x && seg.y === y)) {
            emptyCells.push({ x, y });
          }
        }
      }
      if (emptyCells.length === 0) return { x: 4, y: 4 };
      return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    };

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        let target = food;

        // Valid directions: up, down, left, right
        const directions = [
          { x: 0, y: -1 }, // up
          { x: 0, y: 1 },  // down
          { x: -1, y: 0 }, // left
          { x: 1, y: 0 },  // right
        ];

        // Filter out directions that immediately hit walls or self
        const safeDirections = directions.filter((dir) => {
          const nextX = head.x + dir.x;
          const nextY = head.y + dir.y;
          // Wall check
          if (nextX < 0 || nextX >= GRID_SIZE || nextY < 0 || nextY >= GRID_SIZE) {
            return false;
          }
          // Self collision check (ignore tail as it will move)
          const hitsSelf = prevSnake
            .slice(0, -1)
            .some((seg) => seg.x === nextX && seg.y === nextY);
          return !hitsSelf;
        });

        // If trapped, reset snake
        if (safeDirections.length === 0) {
          return INITIAL_SNAKE;
        }

        // Pick direction closest to food (Manhattan distance)
        safeDirections.sort((a, b) => {
          const distA =
            Math.abs(head.x + a.x - target.x) + Math.abs(head.y + a.y - target.y);
          const distB =
            Math.abs(head.x + b.x - target.x) + Math.abs(head.y + b.y - target.y);
          return distA - distB;
        });

        const bestDir = safeDirections[0];
        const newHead = { x: head.x + bestDir.x, y: head.y + bestDir.y };

        // Check if ate food
        if (newHead.x === target.x && newHead.y === target.y) {
          const newSnake = [newHead, ...prevSnake];
          // Spawn new food
          setFood(spawnFood(newSnake));
          // If snake too long (over 10), trim to keep agile
          if (newSnake.length > 9) {
            newSnake.pop();
          }
          return newSnake;
        }

        // Normal move
        return [newHead, ...prevSnake.slice(0, -1)];
      });
    }, 135);

    return () => clearInterval(interval);
  }, [food, prefersReducedMotion]);

  const cellPx = size === "sm" ? 3.5 : 4.5;
  const gapPx = size === "sm" ? 1.5 : 2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3.5 py-2.5 px-3.5 rounded-2xl bg-neutral-900/80 dark:bg-neutral-800/90 border border-white/10 text-neutral-200 shadow-md backdrop-blur-md ${className}`}
    >
      {/* 8x8 autonomous retro snake grid */}
      <div
        className="relative rounded-lg p-1.5 bg-neutral-950/90 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)] flex-shrink-0"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_SIZE}, ${cellPx}px)`,
          gap: `${gapPx}px`,
        }}
        title="Micro Snake Autonomous Loader"
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
          const x = index % GRID_SIZE;
          const y = Math.floor(index / GRID_SIZE);

          const isHead = snake[0]?.x === x && snake[0]?.y === y;
          const isBody =
            !isHead && snake.some((seg) => seg.x === x && seg.y === y);
          const isFood = food.x === x && food.y === y;

          let cellClass = "bg-neutral-800/40 rounded-[1.5px]";
          if (isHead) {
            cellClass =
              "bg-emerald-400 rounded-sm shadow-[0_0_6px_rgba(52,211,153,0.9)] animate-pulse";
          } else if (isBody) {
            cellClass =
              "bg-emerald-500/85 rounded-[1.5px] shadow-[0_0_3px_rgba(16,185,129,0.5)]";
          } else if (isFood) {
            cellClass =
              "bg-rose-500 rounded-sm shadow-[0_0_7px_rgba(244,63,94,1)] animate-ping duration-1000";
          }

          return (
            <div
              key={index}
              style={{ width: `${cellPx}px`, height: `${cellPx}px` }}
              className={`transition-colors duration-75 ${cellClass}`}
            />
          );
        })}
      </div>

      {/* Accessible status message */}
      <div className="flex flex-col text-left">
        <span className="text-xs sm:text-[13px] font-medium text-neutral-200 tracking-wide flex items-center gap-1.5">
          {label}
        </span>
        <span className="text-[10px] text-neutral-400 flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          Processing knowledge base &amp; requirements
        </span>
      </div>
    </div>
  );
}
