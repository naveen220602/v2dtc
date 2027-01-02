import { ELEMENT_REGISTRY } from "../../config/elementRegistry";

export default function Toolbar (){
    const handleDragStart=(e,elementType)=>{
        e.dataTransfer.setData('elementType',elementType);
    };
    return(
        <aside className="w-64 bg-white border-r border-slate-200 p-4 overflow-y-auto">
            <h2 className="text-sm font-semibold text-slate-500 uppercase mb-3">
                Elements
            </h2>
            <div className="space-y-2">
                {Object.values(ELEMENT_REGISTRY)
                .filter((el)=>el.type!=="root")
                .map((el)=>(
                    <div
                        key={el.type}
                        draggable
                        onDragStart={(e)=>handleDragStart(e,el.type)}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 text-sm font-medium text-slate-700"
                        >
                            {el.name}
                    </div>
                ))}
            </div>
        </aside>
    );
}