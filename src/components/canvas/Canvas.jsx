import { useState } from "react"
import {ELEMENT_REGISTRY} from "../../config/elementRegistry.js"
export default function Canvas({nodesById, rootIds, onDropElement, selectedId, onSelectNode, setEditingId, editingId, unselectNode}){
    const [dragOverId, setDragOverId] = useState(null);

    const handleDragOver = (e) =>{
        e.preventDefault()
        setDragOverId((prev) =>(prev === null ? "root" : prev))
    }
    const handleDragLeave = (e) =>{
        if(e.currentTarget.contains(e.relatedTarget)) return;
        setDragOverId(null);
    }
    const handleDrop = (e) =>{
        e.preventDefault()
        setDragOverId(null);
        const elementType = e.dataTransfer.getData("elementType");
        if(elementType){
            onDropElement(elementType)
        }
    }

    const renderNode = (id)=>{
        const node = nodesById[id];
        if(!node) return null;
        const config = ELEMENT_REGISTRY[node.type] || {};
        const Tag = node.tag || config?.tag || "div";
        const isSelected = node.id === selectedId;
        const isVoid = Boolean(config?.isVoid);
        const canDrop = Boolean(config?.canHaveChildren);
        const isDragOver = dragOverId === node.id;
        const isDragging = dragOverId !== null;


        if(Tag === 'img'){
            return(
                <Tag
                key = {node.id}
                onClick = {(e)=>{
                    e.stopPropagation()
                    onSelectNode(node.id)
                }}
                src = {node.src || "https://placehold.co/300x200?text=Image"}
                alt = {node.alt || "Placeholder Image"}
                className = {`cursor-pointer ${node.className || ""} ${
                    isSelected ? "ring-2 ring-blue-500 outline-none" : ""
                }`}
                />
            )
        }
        if(isVoid){
            return(
                <Tag
                key = {node.id}
                onClick = {(e)=>{
                    e.stopPropagation()
                    onSelectNode(node.id)
                }}
                onDoubleClick = {(e)=>{
                    e.stopPropagation()
                    setEditingId(node.id)
                }}
                readOnly = {editingId!==node.id}
                onBlur = {()=>{setEditingId(null)}}
                placeholder = {node.type === "input" ? node.content : undefined}
                className = {`cursor-pointer ${node.className || ""} ${
                    isSelected ? "ring-2 ring-blue-500 outline-none" : ""
                }`}
                />
            )
        }
        return(
            <Tag
            key = {node.id}
            onClick = {(e)=>{
                e.stopPropagation();
                onSelectNode(node.id);
            }}
            onDoubleClick = {(e)=>{
                e.stopPropagation()
                setEditingId(node.id);
            }}
            onDragOver={
                canDrop ? (e)=>{
                    e.preventDefault()
                    e.stopPropagation()
                    setDragOverId(node.id)
                }
                :
                undefined
            }
            onDragLeave={
                canDrop ? (e)=>{
                    e.stopPropagation();
                    if(e.currentTarget.contains(e.relatedTarget)) return;
                    setDragOverId((prev)=>(prev === node.id? "root" : prev))
                }
                :
                undefined
            } 
            onDrop={
                canDrop ? (e)=>{
                    e.preventDefault();
                    e.stopPropagation();
                    setDragOverId(null);
                    const elementType = e.dataTransfer.getData("elementType")
                    if(elementType){
                        onDropElement(elementType, node.id);
                    }
                }: undefined
            }
            className = {`cursor-pointer ${node.className || ""} ${isDragging && canDrop && node.id !== "root" ? "p-4 border border-dashed border-slate-300":""}
                ${isSelected ? "ring-2 ring-blue-500 outline-none" : ""}
             ${isDragOver ? "ring-2 ring-dashed ring-emerald-500 bg-emerald-50/40":""}`}
            >
                {canDrop && node.children?.length>0 ? node.children.map(renderNode)
                :node.id === "root" ? <p className="text-slate-400 text-center mt-20 pointer-events-none">Drop an element here</p>
                : (node.content || node.type)} 
            </Tag>
        );
    };
    
    return(
        <main
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
        onClick={()=>{unselectNode()}}
        className="flex-1 flex flex-col bg-slate-100 overflow-y-auto">
            {rootIds.map(renderNode)}
        </main>
    )
}