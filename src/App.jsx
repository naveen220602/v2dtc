import { useState } from 'react'
import './App.css'
import { ELEMENT_REGISTRY } from './config/elementRegistry';
import Toolbar from './components/toolbar/Toolbar';
import Canvas from './components/canvas/Canvas';
import Presetspanel from './components/presets/PresetsPanel';

function App() {
  const [nodes, setNodes] = useState([]);
  const [selectedId,setSelectedId] = useState(null);

  const handleDropElement = (elementType)=>{
    const config = ELEMENT_REGISTRY[elementType];
    if(!config) return;

    const newNode = {
      id:`${elementType}-${Date.now()}`,
      type: elementType,
      tag: config.tag,
      content: config.defaultContent || '',
      className:config.defaultClasses || '',
      style: {},
    };
    setNodes((prev)=>[...prev, newNode]);
    setSelectedId(newNode.id);
  };
  const handleApplyPreset = (nodeId, newClasses)=>{
    setNodes((prev)=>prev.map((node)=>
      node.id===nodeId ? {...node, className:newClasses}:node))
  }
  const selectedNode = nodes.find((node)=>node.id === selectedId)||null;
  const handleElementDelete = (nodeId)=>{
    setNodes((prev)=>(prev.filter((node)=>node.id !== nodeId)))
    setSelectedId(null)
  }
  return (
    <div className='flex h-screen overflow-hidden'>
      <Toolbar/>
      <div className='flex-1 flex flex-col min-w-0 overflow-hidden'>
        <Presetspanel
        selectedNode={selectedNode}
        onApplyPreset={handleApplyPreset}
        onElementDelete= {handleElementDelete}/>
        <Canvas
        nodes={nodes}
        onDropElement={handleDropElement}
        selectedId={selectedId}
        onSelectNode={setSelectedId}/>
      </div>
    </div>
  )
}

export default App
