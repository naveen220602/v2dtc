import {ELEMENT_REGISTRY} from "../../config/elementRegistry.js"
export default function Canvas({nodes, onDropElement, selectedId, onSelectNode, setEditingId, editingId, unselectNode}){
    const handleDragOver = (e) =>{
        e.preventDefault()
    }
    const handleDrop = (e) =>{
        e.preventDefault()
        const elementType = e.dataTransfer.getData("elementType");
        if(elementType){
            onDropElement(elementType)
        }
    }
    
    return(
        <main
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={()=>{unselectNode()}}
        className="flex-1 p-6 bg-slate-100 overflow-y-auto">
            <div
            className="w-full max-w-[1440px] min-h-full mx-auto bg-white border border-slate-200 p-6 shadow-sm">
                {nodes.length===0 ? (
                    <p
                    className="text-slate-400 text-center mt-20">
                        Drop an element here
                    </p>
                ):
                (
                    <div>
                        {nodes.map((node)=>{
                            const config = ELEMENT_REGISTRY[node.type] || {};
                            const Tag = node.tag || config?.tag || "div"
                            const isSelected = node.id === selectedId;
                            const isVoid = Boolean(config?.isVoid)

                            if(Tag === "img"){
                                return(
                                    <Tag
                                    key={node.id}
                                    onClick = {(e)=>{
                                        e.stopPropagation();
                                        onSelectNode(node.id)
                                    }}
                                    
                                    src = {node.src|| "https://placehold.co/300x200?text=Image"}
                                    alt = {node.alt|| "Placeholder Image"}
                                    className={`cursor-pointer ${node.className || ''} ${
                                        isSelected ? "ring-2 ring-blue-500 outline-none": ""
                                    }`}/>
                                )
                            }   

                            if(isVoid){
                                return(
                                    <Tag
                                    key = {node.id}
                                    onClick={(e)=>{
                                        e.stopPropagation();
                                        onSelectNode(node.id)
                                    }}
                                    onDoubleClick = {(e)=>{
                                        e.stopPropagation();
                                        setEditingId(node.id)
                                    }}
                                    readOnly = {editingId !== node.id}
                                    onBlur = {()=>{setEditingId(null)}}
                                    placeholder = {node.type === "input" ? node.content : undefined}
                                    className = {`cursor-pointer ${node.className || ''} ${
                                        isSelected ? "ring-2 ring-blue-500 outline-none" : ""
                                    }`}/>
                                )
                            }
                            return(
                                <Tag
                                key = {node.id}
                                onClick={(e)=>{
                                    e.stopPropagation()
                                    onSelectNode(node.id)
                                }}
                                onDoubleClick = {(e)=>{
                                    e.stopPropagation();
                                    setEditingId(node.id)
                                }}
                                onBlur = {()=>{setEditingId(null)}}
                                className = {`cursor-pointer ${node.className || ''} ${
                                    isSelected ? "ring-2 ring-blue-500 outline-none":""
                                }`}>
                                    {node.content || node.type}
                                </Tag>
                            )
                        })}
                    </div>
                )}
            </div>
        </main>
    )
}