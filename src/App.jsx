import { useState, useEffect} from 'react'
import './App.css'
import { ELEMENT_REGISTRY } from './config/elementRegistry';
import Toolbar from './components/toolbar/Toolbar';
import Canvas from './components/canvas/Canvas';
import Presetspanel from './components/presets/PresetsPanel';

function App() {
  const [selectedId,setSelectedId] = useState(null);
  const [past, setPast] = useState([])
  const [future, setFuture] = useState([])
  const [editingId, setEditingId] = useState(null);
  const [tree, setTree] = useState({
    nodesById:{
      root:{
        id:"root",
        type: "root",
        tag: "div",
        content: "",
        className: "block w-full min-h-full",
        children: [],
        parentId: null,
        style: {},
      },
    },
    rootIds:["root"],
  })


  const handleDropElement = (elementType, parentId = "root")=>{
    if(elementType === "root") return;
    const config = ELEMENT_REGISTRY[elementType];
    if(!config) return;
    const newNode = {
      id:`${elementType}-${Date.now()}`,
      type: elementType,
      tag: config.tag,
      content: config.defaultContent || '',
      className:config.defaultClasses || '',
      children: config.canHaveChildren ? [] : null,
      parentId,
      style: {},
    };
    
    setPast((prev)=>[...prev,tree]);
    setTree((prev)=>{
      const nextNodesById = {...prev.nodesById,[newNode.id]: newNode}
      if( parentId && prev.nodesById[parentId]){
        const parent = prev.nodesById[parentId];
        nextNodesById[parentId] = {
          ...parent,
          children :[...(parent.children || []), newNode.id]
        }
        return {...prev, nodesById: nextNodesById}
      }
      return{
        nodesById: nextNodesById,
        rootIds: [...prev.rootIds, newNode.id ]
      }
    });
    setFuture([]);
    setSelectedId(newNode.id);
  };
  const collectSubtreeIds = (nodesById, id, acc = [])=>{
    const node = nodesById[id];
    if(!node) return acc;
    acc.push(id);
    if(node.children?.length){
      for(const childId of node.children)
      {
        collectSubtreeIds(nodesById, childId, acc)
      }
      
    }
    return acc;
  }

  const handleResetSelection =()=>{
    setSelectedId(null)
  }
  const handleApplyPreset = (nodeId, newClasses)=>{
    setPast((prev)=>[...prev,tree]);
    setTree((prev)=>{
      const target = prev.nodesById[nodeId];
      if(!target) return prev;
      return{
        ...prev,
        nodesById:{
          ...prev.nodesById,
          [nodeId]:{...target, className:newClasses},
        },
      }
    })
    setFuture([])
  }
  const handleElementDelete = (nodeId)=>{
    if(nodeId === "root") return;
    const target = tree.nodesById[nodeId];
    if(!target) return;

    setPast((prev)=>[...prev, tree])
    setTree((prev)=>{
      const idsToDelete = collectSubtreeIds(prev.nodesById, nodeId);
      const nextNodesById = {...prev.nodesById};
      for(const id of idsToDelete){
        delete nextNodesById[id]
      }

      if(target.parentId && nextNodesById[target.parentId]){
        const parent = nextNodesById[target.parentId];
        nextNodesById[target.parentId] = {
          ...parent,
          children: parent.children.filter((id)=> id !== nodeId),
        }
        return {...prev, nodesById: nextNodesById};
      }
      return{
        nodesById:nextNodesById,
        rootIds: prev.rootIds.filter((id)=> id!==nodeId),
      }
    });
    setFuture([]);
    setSelectedId(null);
  }

  const onUndo =()=>{
    if(past.length === 0) return;
    const previous = past[past.length-1];
    setPast((prev)=>prev.slice(0,-1));
    setFuture((prev)=>[...prev,tree])
    setTree(previous)

  }
  const onRedo = ()=>{
    if (future.length === 0) return;
    const next = future[future.length-1];
    setFuture((prev)=>prev.slice(0,-1))
    setPast((prev)=>[...prev,tree])
    setTree(next)
  }

  const selectedNode = selectedId ? tree.nodesById[selectedId] || null : null;

  useEffect(()=>{
      const handleKeyDown = (e)=>{
        const isTyping = (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") && !document.activeElement.readOnly;
        if(isTyping) return;
        if( selectedNode && e.key.toLowerCase() === "delete"){
            e.preventDefault()
            handleElementDelete(selectedNode.id)
        } 
        if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z'){
          e.preventDefault();
          if(e.shiftKey){
            onRedo();
          }
          else{
            onUndo();
          }
        }
        if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y'){
          e.preventDefault()
          onRedo();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return()=>{
        window.removeEventListener('keydown', handleKeyDown)
      }
    },[onUndo,onRedo, selectedNode, handleElementDelete])
  return (
    <div className='flex h-screen overflow-hidden'>
      <Toolbar/>
      <div className='flex-1 flex flex-col min-w-0 overflow-hidden'>
        <Presetspanel
        selectedNode={selectedNode}
        onApplyPreset={handleApplyPreset}
        onElementDelete= {handleElementDelete}
        onUndo={onUndo}
        onRedo={onRedo}/>
        <Canvas
        unselectNode = {handleResetSelection}
        nodesById = {tree.nodesById}
        rootIds = {tree.rootIds}
        editingId = {editingId}
        setEditingId={setEditingId}
        onDropElement={handleDropElement}
        selectedId={selectedId}
        onSelectNode={setSelectedId}/>
      </div>
    </div>
  )
}

export default App
