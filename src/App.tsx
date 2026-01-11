

import React from 'react'

import { TreeView } from './components/TreeView'

const data = [
  { id: '1', name: 'Root', hasChildren: true }
]

export default function App() {
  return (

    <>
    <div  className='p-10 bg-green-500 text-center font-bold'>
      <h2>Tree View Component</h2>
      <TreeView data={data} />
    </div>
    </>
  )
}
