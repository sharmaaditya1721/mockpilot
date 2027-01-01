import { LoaderCircle, Mic, MicOff, Send, X } from 'lucide-react';

export default function AnswerInput({
  value,
  onChange,
  onSubmit,
  validationMessage,
  voiceState,
  onToggleListening,
  onClearAnswer,
  voiceError,
  voiceHint,
  isSubmitting = false,
  isConfirmationOpen = false,
}) {
  const isListening = voiceState === 'listening';
  const isTranscribing = voiceState === 'transcribing';
  const isIdle = voiceState === 'idle';
  const isUnsupported = voiceState === 'unsupported';
  const isDenied = voiceState === 'denied';

  const handleSubmit = () => {
    if (!value.trim() || isSubmitting || isConfirmationOpen) {
      return;
    }
    onSubmit();
  };

  return (
    <section className="glass-card p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="section-label">Your answer</div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Structure your thoughts clearly by typing, speaking, or combining
            both.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleListening}
          disabled={isUnsupported || isSubmitting || isConfirmationOpen}
          aria-label={isListening ? 'Stop voice recording' : 'Start voice answer'}
          className={
            isListening
              ? 'inline-flex items-center justify-center gap-2 rounded-full border border-rose-400/50 bg-rose-500/20 px-4 py-2.5 text-sm font-semibold text-rose-100 shadow-[0_0_24px_rgba(244,63,94,0.28)]'
              : 'secondary-button px-4 py-2.5'
          }
        >
          {isListening ? (
            <MicOff className="h-4 w-4" />
          ) : (
            <Mic className="h-4 w-4 text-violet-300" />
          )}
          {isListening ? 'Stop Recording' : 'Speak Answer'}
        </button>
      </div>

      {/* Voice status indicator */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
        {isListening && (
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 font-medium text-rose-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
            Listening to your microphone...
          </span>
        )}

        {isTranscribing && (
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 font-medium text-sky-200">
            <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
            Live transcribing...
          </span>
        )}

        {isIdle && voiceHint && (
          <span className="text-slate-400">{voiceHint}</span>
        )}

        {isUnsupported && (
          <span className="text-amber-300">
            Voice input is not supported in this browser. Please type your
            answer.
          </span>
        )}

        {isDenied && (
          <span className="text-rose-300">
            Microphone access was denied. You can still type your answer.
          </span>
        )}

        {voiceError && !isDenied && !isUnsupported && (
          <span className="text-rose-300">{voiceError}</span>
        )}
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isSubmitting || isConfirmationOpen}
        rows={8}
        placeholder="Type your response here... Tip: include context, your approach, a concrete example, and the outcome."
        className="mt-5 w-full rounded-2xl border border-white/15 bg-[#070b1e]/75 px-5 py-4 text-sm leading-7 text-slate-100 outline-none backdrop-blur-md transition placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-[#090e26]/90 focus:ring-4 focus:ring-violet-500/15 disabled:cursor-not-allowed disabled:opacity-55"
      />

      {validationMessage && (
        <p className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/15 px-4 py-2.5 text-sm font-medium text-rose-200">
          {validationMessage}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-slate-400 sm:text-sm">
          Aim for a clear answer, one concrete example, and a crisp takeaway.
        </div>

        <div className="flex flex-wrap gap-3">
          {value.trim() && !isSubmitting && (
            <button
              type="button"
              onClick={onClearAnswer}
              disabled={isSubmitting || isConfirmationOpen}
              className="secondary-button px-4 py-2.5"
            >
              <X className="h-4 w-4" />
              Clear
            </button>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!value.trim() || isSubmitting || isConfirmationOpen}
            className="primary-button px-6 py-2.5"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Evaluating...
              </>
            ) : (
              <>
                Submit Answer
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
