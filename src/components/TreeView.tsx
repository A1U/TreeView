
import React, { useState } from 'react'

export interface TreeNode {
  id: string
  name: string
  children?: TreeNode[]
  hasChildren?: boolean
  isExpanded?: boolean
}

export const TreeView = ({ data }: { data: TreeNode[] }) => {
  const [tree, setTree] = useState<TreeNode[]>(data)

  // Recursively update a node in the tree
  const updateNode = (nodes: TreeNode[], targetId: string, updater: (node: TreeNode) => TreeNode): TreeNode[] => {
    return nodes.map(node => {
      if (node.id === targetId) {
        return updater(node)
      }
      if (node.children) {
        return { ...node, children: updateNode(node.children, targetId, updater) }
      }
      return node
    })
  }

  const toggle = (nodeId: string) => {
    setTree(prevTree => 
      updateNode(prevTree, nodeId, node => ({
        ...node,
        isExpanded: !node.isExpanded
      }))
    )
  }

  const addChild = (nodeId: string) => {
    const name = prompt('Node name')
    if (!name) return
    
    setTree(prevTree =>
      updateNode(prevTree, nodeId, node => ({
        ...node,
        children: [...(node.children || []), { id: crypto.randomUUID(), name }],
        hasChildren: true,
        isExpanded: true
      }))
    )
  }

  const renderNode = (node: TreeNode, level: number = 0) => (
    <div key={node.id} className="flex flex-col items-center">
      <div className="flex flex-col items-center space-y-2">
        {/* Node name and controls */}
        <div className="flex items-center space-x-2 bg-white border-2 border-gray-300 rounded-lg px-4 py-2 shadow">
          <span className="font-medium">{node.name}</span>
          <button
            onClick={() => addChild(node.id)}
            className="px-2 py-1 text-sm border border-blue-500 text-blue-500 rounded hover:bg-blue-50"
          >
            Add
          </button>
          {(node.hasChildren || node.children?.length) && (
            <button
              onClick={() => toggle(node.id)}
              className="px-2 py-1 text-sm border border-gray-500 rounded hover:bg-gray-100"
            >
              {node.isExpanded ? '−' : '+'}
            </button>
          )}
        </div>

        {/* Children */}
        {node.isExpanded && node.children && node.children.length > 0 && (
          <div className="relative pt-8">
            {/* Vertical line down */}
            <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-gray-400 -translate-x-1/2" />
            
            {/* Horizontal connector for multiple children */}
            {node.children.length > 1 && (
              <div
                className="absolute top-8 left-0 right-0 h-0.5 bg-gray-400"
                style={{ width: `${(node.children.length - 1) * 200}px`, left: '50%', transform: 'translateX(-50%)' }}
              />
            )}
            
            {/* Child nodes */}
            <div className="flex gap-8">
              {node.children.map((child, index) => (
                <div key={child.id} className="relative">
                  {node.children!.length > 1 && (
                    <div className="absolute bottom-full left-1/2 w-0.5 h-8 bg-gray-400 -translate-x-1/2" />
                  )}
                  {renderNode(child, level + 1)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="p-8 overflow-auto">
      <div className="flex gap-8 justify-center">
        {tree.map(node => renderNode(node))}
      </div>
    </div>
  )
}

// Demo usage
const initialData: TreeNode[] = [
  {
    id: '1',
    name: 'Root',
    hasChildren: true,
    isExpanded: true,
    children: [
      { id: '2', name: 'Child 1' },
      { 
        id: '3', 
        name: 'Child 2',
        hasChildren: true,
        isExpanded: true,
        children: [
          { id: '4', name: 'Grandchild 1' },
          { id: '5', name: 'Grandchild 2' }
        ]
      }
    ]
  }
]

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-center mb-8">Tree View Component</h1>
      <TreeView data={initialData} />
    </div>
  )
}