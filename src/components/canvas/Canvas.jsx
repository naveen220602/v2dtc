import { useState } from "react"
import {ELEMENT_REGISTRY} from "../../config/elementRegistry.js"
export default function Canvas({nodes, onDropElement, selectedId, onSelectNode, setEditingId, editingId, unselectNode}){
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

    const renderNode = (node)=>{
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
            className = {`cursor-pointer ${node.className || ""} ${isDragging && canDrop ? "p-4 border border-dashed border-slate-300":""}
                ${isSelected ? "ring-2 ring-blue-500 outline-none" : ""}
            } ${isDragOver ? "ring-2 ring-dashed ring-emerald-500 bg-emerald-50/40":""}`}
            } ${isDragOver ? "ring-2 ring-dashed ring-emerald-500 bg-emerald-50/40":""}`}
            >
                {canDrop ?(
                    node.children?.length > 0 ? (node.children.map(renderNode)):
                    (node.content || node.type)
                ):(node.content || node.type)}    
            </Tag>
        );
    };
    
    return(
        <main
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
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
                        {nodes.map(renderNode)}
                    </div>
                )}
            </div>
        </main>
    )
}