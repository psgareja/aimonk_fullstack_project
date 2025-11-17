import React, { useEffect, useState } from "react";
import TagView from "./components/TagView";
import { fetchTrees, saveTree, updateTree } from "./api";

function clone(obj){ return JSON.parse(JSON.stringify(obj)); }

export default function App(){
  const [trees, setTrees] = useState([]);

  useEffect(()=> {
    fetchTrees().then(res => setTrees(res.data || [])).catch(()=> setTrees([]));
  }, []);

  const handleExport = async (treeObj, record) => {
    try{
      if(record && record.id){
        await updateTree(record.id, treeObj);
        alert("Saved (updated) to backend.");
      } else {
        const res = await saveTree(treeObj);
        alert("Saved new tree. ID: " + (res.data && res.data.id));
      }
    }catch(e){
      console.error(e);
      alert("Error saving to backend. See console.");
    }
  };

  const updateRecordTree = (idx, newTree) => {
    const newArr = clone(trees);
    newArr[idx].tree_json = newTree;
    setTrees(newArr);
  };

  return (
    <div className="app">
      <h1>AIMonk Nested Tags Tree (React + Flask + MySQL)</h1>

      {trees.map((rec, idx) => (
        <div key={rec.id || idx} className="tree-record">
          <TagView node={rec.tree_json} onChange={(nt)=> updateRecordTree(idx, nt)} />
          <div style={{marginTop:8}}>
            <button onClick={()=> handleExport(rec.tree_json, rec)}>Export (Save)</button>
          </div>
        </div>
      ))}

      <div style={{marginTop:20}}>
        <button onClick={() => setTrees([...trees, { id: null, tree_json: { name: "root", data: "Data" } }])}>
          Add New Tree
        </button>
      </div>
    </div>
  );
}