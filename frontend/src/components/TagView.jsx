import React, { useState } from "react";

function TagViewInner({ node, onChange }){
  const [collapsed, setCollapsed] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(node.name || "");

  const updateNode = (patch) => {
    const updated = {...node, ...patch};
    // remove undefined keys
    Object.keys(updated).forEach(k => updated[k]===undefined && delete updated[k]);
    onChange(updated);
  };

  const addChild = () => {
    const newChild = { name: "New Child", data: "Data" };
    if(node.data !== undefined){
      updateNode({ data: undefined, children: [newChild] });
    } else {
      updateNode({ children: [...(node.children || []), newChild] });
    }
  };

  const updateChildAt = (i, child) => {
    const newKids = [...(node.children || [])];
    newKids[i] = child;
    updateNode({ children: newKids });
  };

  return (
    <div className="tag-box">
      <div className="tag-header">
        <button className="collapse-btn" onClick={()=> setCollapsed(!collapsed)}>{collapsed ? ">" : "v"}</button>

        {editingName ? (
          <input className="name-input" value={nameInput}
            onChange={(e)=> setNameInput(e.target.value)}
            onKeyDown={(e)=> { if(e.key==="Enter"){ updateNode({ name: nameInput }); setEditingName(false); } }}
            onBlur={()=> { updateNode({ name: nameInput }); setEditingName(false); }}
            autoFocus
          />
        ) : (
          <div className="name-label" onClick={()=> { setEditingName(true); }}>
            {node.name}
          </div>
        )}

        <div style={{marginLeft:"auto"}}>
          <button onClick={addChild}>Add Child</button>
        </div>
      </div>

      {!collapsed && (
        <div className="tag-body">
          {node.children ? (
            node.children.map((child, i) => (
              <TagViewInner key={i} node={child} onChange={(c)=> updateChildAt(i, c)} />
            ))
          ) : (
            <input className="data-input" value={node.data || ""} onChange={(e)=> updateNode({ data: e.target.value })} />
          )}
        </div>
      )}
    </div>
  );
}

export default function TagView({ node, onChange }){
  // ensure parent changes propagate
  return <TagViewInner node={node} onChange={onChange} />;
}