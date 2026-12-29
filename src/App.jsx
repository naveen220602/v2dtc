import { useState, useEffect} from 'react'
import './App.css'
import { ELEMENT_REGISTRY } from './config/elementRegistry';
import Toolbar from './components/toolbar/Toolbar';
import Canvas from './components/canvas/Canvas';
import Presetspanel from './components/presets/PresetsPanel';

function App() {
  const [nodes, setNodes] = useState([]);
  const [selectedId,setSelectedId] = useState(null);
  const [past, setPast] = useState([])
  const [future, setFuture] = useState([])
  const [editingId, setEditingId] = useState(null);


  const handleDropElement = (elementType, parentId = null)=>{
    const config = ELEMENT_REGISTRY[elementType];
    if(!config) return;
    const newNode = {
      id:`${elementType}-${Date.now()}`,
      type: elementType,
      tag: config.tag,
      content: config.defaultContent || '',
      className:config.defaultClasses || '',
      children: config.canHaveChildren ? [] : null,
      style: {},
    };
    
    setPast((prev)=>[...prev,nodes]);
    setNodes((prev)=>{
      if(!parentId) return [...prev, newNode];
      return insertNode(prev, parentId, newNode)
    });
    setFuture([]);
    setSelectedId(newNode.id);
  };
  const handleResetSelection =()=>{
    setSelectedId(null)
  }
  const handleApplyPreset = (nodeId, newClasses)=>{
    setPast((prev)=>[...prev,nodes]);
    setNodes((prev)=>prev.map((node)=>
      node.id===nodeId ? {...node, className:newClasses}:node))
    setFuture([])
  }
  const selectedNode = nodes.find((node)=>node.id === selectedId)||null;
  const handleElementDelete = (nodeId)=>{
    setPast((prev)=>[...prev,nodes]);
    setNodes((prev)=>(prev.filter((node)=>node.id !== nodeId)))
    setFuture([])
    setSelectedId(null)
  }
  const onUndo =()=>{
    if(past.length === 0) return;
    const previous = past[past.length-1];
    setPast((prev)=>prev.slice(0,-1));
    setFuture((prev)=>[...prev,nodes])
    setNodes(previous)

  }
  const onRedo = ()=>{
    if (future.length === 0) return;
    const next = future[future.length-1];
    setFuture((prev)=>prev.slice(0,-1))
    setPast((prev)=>[...prev,nodes])
    setNodes(next)
  }
    const insertNode = (list,parentId,newNode)=>{
    return list.map((node)=>{
      if(node.id === parentId){
        return{
          ...node,
          children:[...(node.children || []), newNode]
        }
      }
      if(node.children){
        return{
          ...node,
          children: insertNode(node.children, parentId, newNode),
        }
      }
      return node
    })
  }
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
        nodes={nodes}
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
