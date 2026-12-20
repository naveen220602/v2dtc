import { ELEMENT_REGISTRY } from "../../config/elementRegistry.js";

export default function Canvas({nodes, onDropElement,selectedId,onSelectNode}){
    const handleDragOver=(e)=>{
        e.preventDefault();
    }

    const handleDrop = (e)=>{
        e.preventDefault();
        const elementType = e.dataTransfer.getData("elementType")
        if(elementType){
            onDropElement(elementType)
        }
    }
    return(
        <main
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex-1 p-8 bg-slate-100 overflow-y-auto"
        >
            <div className="max-w-4xl mx-auto min-h-[80vh] bg-white rounded-lg shadow p-6">
                {nodes.length===0 ? (
                    <p className="text-slate-400 text-center mt-20">
                        Drop an element here
                    </p>
                )
                :
                (nodes.map((node)=>{
                    const Tag = node.tag || "div";
                    const isSelected = node.id === selectedId;
                    const isVoid = Tag === "input" || Tag === "img";

                    return(
                        <Tag
                        key={node.id}
                        onClick={(e)=>{
                            e.stopPropagation();
                            onSelectNode(node.id)}}
                        className={`cursor-pointer ${node.className|| ''}${
                            isSelected ? "ring-2 ring-blue-500 outline-none" : ""}`}>
                        {isVoid ? null : node.content || node.type}
                        </Tag>
                    )
                }))
                }
            </div>
        </main>
        
    )

}