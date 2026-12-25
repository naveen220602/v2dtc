import { STYLE_PRESETS } from "../../config/stylePresets";

export default function PresetsPanel({ selectedNode, onApplyPreset, onElementDelete, onUndo, onRedo }) {
  if (!selectedNode) {
    return (
      <header className="h-20 shrink-0 border-b border-slate-200 bg-white px-5 flex items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Styles
        </span>
        <p className="text-sm text-slate-400">
          Select an element on the canvas to pick a style preset.
        </p>
      </header>
    );
  }

  const presets = STYLE_PRESETS[selectedNode.type] || [];

  return (
    <header className="h-20 shrink-0 border-b border-slate-200 bg-white px-4 flex items-center gap-4">
      {/* Left label showing which element is selected */}
      <div className="shrink-0 pr-3 border-r border-slate-200">
        <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Styles
        </h2>
        <p className="text-sm font-semibold text-slate-900 capitalize leading-tight">
          {selectedNode.type} ({presets.length})
        </p>
      </div>

      {/* Horizontal scrollable ribbon of mini preset cards */}
      <div className="flex-1 flex items-center gap-2.5 overflow-x-auto py-1">
        {presets.map((preset) => {
          const isActive = selectedNode.className === preset.classes;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApplyPreset(selectedNode.id, preset.classes)}
              className={`shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                isActive
                  ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {/* Scaled-down live preview */}
              <div className="h-7 flex items-center justify-center pointer-events-none overflow-hidden max-w-[110px]">
                <span className={`${preset.classes} text-[11px] px-2 py-0.5 whitespace-nowrap truncate`}>
                  {selectedNode.content || selectedNode.type}
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-500 mt-1 whitespace-nowrap">
                {preset.name}
              </span>
            </button>
          );
        })}
      </div>
      <div>
        <button className="w-8 h-8 flex items-center justify-center rounded-md bg-red-500 text-white text-sm font-semibold hover:bg-red-600 active:scale-95 transition cursor-pointer shadow-sm"
        onClick={()=>onElementDelete(selectedNode.id)}>
          X
        </button>
        <button
        onClick={()=>onUndo()}>
          undo
        </button>
                <button
        onClick={()=>onRedo()}>
          redo
        </button>
      </div>
    </header>
  );
}