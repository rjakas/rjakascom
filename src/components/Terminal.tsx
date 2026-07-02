import { useState, useEffect, useRef, useCallback } from 'react';

export interface TerminalCommand {
  prompt?: string;
  command: string;
  output: string[];
  outputColors?: string[];
}

interface TerminalProps {
  commands: TerminalCommand[];
  title?: string;
  className?: string;
  autoCycle?: boolean;
  cycleInterval?: number;
  typingSpeed?: number;
}

export default function Terminal({
  commands,
  title = 'rj@chaos:~',
  className = '',
  autoCycle = true,
  cycleInterval = 8000,
  typingSpeed = 30,
}: TerminalProps) {
  const [currentCmdIndex, setCurrentCmdIndex] = useState(0);
  const [typedCommand, setTypedCommand] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [visibleOutputCount, setVisibleOutputCount] = useState(0);
  const [isClearing, setIsClearing] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  const typeCommand = useCallback(
    (cmd: string, onComplete: () => void) => {
      setIsTyping(true);
      setTypedCommand('');
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setTypedCommand(cmd.slice(0, i));
        if (i >= cmd.length) {
          clearInterval(interval);
          setIsTyping(false);
          onComplete();
        }
      }, typingSpeed);
      return () => clearInterval(interval);
    },
    [typingSpeed]
  );

  const runCycle = useCallback(() => {
    if (!commands.length) return;
    const cmd = commands[currentCmdIndex]!;
    setShowOutput(false);
    setVisibleOutputCount(0);
    setOutputLines([]);
    setIsClearing(false);

    const cleanup = typeCommand(cmd.command, () => {
      setTimeout(() => {
        setShowOutput(true);
        setOutputLines(cmd.output);
        let lineIndex = 0;
        const lineInterval = setInterval(() => {
          lineIndex++;
          setVisibleOutputCount(lineIndex);
          if (lineIndex >= cmd.output.length) {
            clearInterval(lineInterval);
          }
        }, 100);
      }, 300);
    });

    return cleanup;
  }, [commands, currentCmdIndex, typeCommand]);

  useEffect(() => {
    const cleanup = runCycle();
    let timer: ReturnType<typeof setTimeout>;

    if (autoCycle && commands.length > 1) {
      timer = setTimeout(() => {
        setIsClearing(true);
        setTimeout(() => {
          setCurrentCmdIndex((prev) => (prev + 1) % commands.length);
        }, 500);
      }, cycleInterval);
    }

    return () => {
      cleanup?.();
      clearTimeout(timer);
    };
  }, [currentCmdIndex, autoCycle, cycleInterval, commands, runCycle]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [typedCommand, visibleOutputCount]);

  const currentCommand = commands[currentCmdIndex];
  const promptStr = currentCommand?.prompt ?? 'rj@chaos:~$';

  return (
    <div
      className={`rounded-xl border border-white/[0.08] overflow-hidden bg-terminal-black ${className}`}
      style={{ boxShadow: '0 0 40px rgba(245, 158, 11, 0.15)' }}
    >
      {/* Title bar */}
      <div
        className="h-9 flex items-center px-4 gap-2"
        style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="ml-3 font-jetbrains text-xs text-white/30">
          {title}
        </span>
      </div>

      {/* Terminal content */}
      <div
        ref={terminalRef}
        className="p-4 font-jetbrains text-[13px] leading-relaxed h-64 overflow-y-auto terminal-scroll"
        style={{ color: 'rgba(255,255,255,0.8)' }}
      >
        <div
          className={
            isClearing ? 'opacity-0 transition-opacity duration-200' : ''
          }
        >
          {/* Prompt line */}
          <div className="flex items-center gap-1">
            <span className="terminal-prompt">{promptStr}</span>
            {!showOutput && (
              <>
                <span>{typedCommand}</span>
                {!isTyping && typedCommand.length > 0 && (
                  <span className="cursor-blink" />
                )}
              </>
            )}
            {showOutput && <span>{currentCommand?.command}</span>}
          </div>

          {/* Output lines */}
          {showOutput &&
            outputLines.slice(0, visibleOutputCount).map((line, i) => (
              <div
                key={i}
                className="mt-1 transition-opacity duration-200"
                style={{
                  color:
                    currentCommand?.outputColors?.[i] ??
                    'rgba(255,255,255,0.8)',
                }}
              >
                {line}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
