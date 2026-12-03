import React, { useState, useRef, useEffect, use } from "react";

export default function Budilnik() {

    const [inputMinutes, setInputMinutes] = useState ('01');
    const [inputSeconds, setInputSeconds] = useState ('00');

    const [initialTime, setInitialTime] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState (false);
    const [isFinished, setInFinished] = useState (false);

    const audioCtxRef = useRef(null);

    const playBudilnik = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscilla;tor.start();
      oscillator.stop(ctx.currentTime + 1);
    } catch (e) {
      console.warn('Браузер заблокировал автовоспроизведение звука:', e);
    }
  };

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const timerId = setInterval(() => {
        setTimeLeft((prevTime) => {
            if (prevTime <= 1) {
                clearInterval(timerId);
                setIsRunning(false);
                setIsFinished(true);
                playBudilnik();
                return 0;   
            }
            return prevTime - 1;
        });
    }, 1000);

     return () => clearInterval(timerId);
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    if (isRunning) return;

    if (timeLeft > 0) {
      setIsRunning(true);
      setIsFinished(false);
      return;
    }

    const mins = Math.max(0, parseInt(inputMinutes, 10) || 0);
    const secs = Math.max(0, parseInt(inputSeconds, 10) || 0);
    const totalSeconds = mins * 60 + secs;

    if (totalSeconds <= 0) return;

    setInitialTime(totalSeconds);
    setTimeLeft(totalSeconds);
    setIsFinished(false);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setInitialTime(0);
    setIsFinished(false);
  };

  const handleInputChange = (setter) => (e) => {
    const val = e.target.value;
    if (val === '' || Number(val) >= 0) {
      setter(val);
    }
  };

  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

   const progress = initialTime > 0 ? (timeLeft / initialTime) * 100 : 0;

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: isFinished ? '#ffe4e6' : '#f8fafc',
      }}
    >
         <h2 style={styles.title}>Будильник</h2>

      <div style={styles.inputsRow}>
        <label style={styles.label}>
          Минуты:
          <input
            type="number"
            min="0"
            value={inputMinutes}
            onChange={handleInputChange(setInputMinutes)}
            disabled={isRunning || timeLeft > 0}
            style={styles.input}
            placeholder="0"
          />
        </label>


        <label style={styles.label}>
          Секунды:
          <input
            type="number"
            min="0"
            max="59"
            value={inputSeconds}
            onChange={handleInputChange(setInputSeconds)}
            disabled={isRunning || timeLeft > 0}
            style={styles.input}
            placeholder="0"
          />
        </label>
      </div>

      <div style={styles.display}>{formatTime(timeLeft)}</div>

      <div style={styles.progressTrack}>
        <div
          style={{
            ...styles.progressFill,
            width: `${progress}%`,
          }}
        />
      </div>


       {isFinished && (
        <div style={styles.alarmBanner}> Время вышло!</div>
      )}

      <div style={styles.buttonsRow}>
        <button
          onClick={handleStart}
          disabled={isRunning}
          style={{
            ...styles.button,
            backgroundColor: isRunning ? '#94a3b8' : '#22c55e',
          }}
        >
          Старт
        </button>

        <button
          onClick={handleStop}
          disabled={!isRunning}
          style={{
            ...styles.button,
            backgroundColor: !isRunning ? '#94a3b8' : '#eab308',
          }}
        >
          Стоп
        </button>

        <button
          onClick={handleReset}
          style={{
            ...styles.button,
            backgroundColor: '#ef4444',
          }}
        >
          Сброс
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '360px',
    margin: '40px auto',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center',
    transition: 'background-color 0.4s ease',
  },
  title: {
    margin: '0 0 20px',
    color: '#1e293b',
  },
   inputsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '14px',
    color: '#475569',
    gap: '6px',
  },
  input: {
    width: '80px',
    padding: '8px',
    fontSize: '18px',
    textAlign: 'center',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
  },
   display: {
    fontSize: '56px',
    fontWeight: '700',
    fontVariantNumeric: 'tabular-nums',
    color: '#0f172a',
    margin: '10px 0',
  },
  progressTrack: {
    width: '100%',
    height: '10px',
    backgroundColor: '#e2e8f0',
    borderRadius: '999px',
    overflow: 'hidden',
    marginBottom: '20px',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    transition: 'width 0.3s linear',
  },
  alarmBanner: {
    padding: '10px',
    marginBottom: '16px',
    backgroundColor: '#f43f5e',
    color: '#ffffff',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '18px',
  },
  buttonsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
  },
  button: {
    flex: 1,
    padding: '10px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
};
