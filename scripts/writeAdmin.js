const fs = require("fs");

const crudTabs = `
// ─── Generic CRUD Tab ────────────────────────────────────────
function CrudTab({ title, storageKey, defaultData, columns, fields, newItem }) {
  const [items, setItems] = React.useState(() => load(storageKey, defaultData));
  const [q, setQ] = React.useState("");
  const [editing, setEditing] = React.useState(null);
  const [adding, setAdding] = React.useState(false);
  const [deleting, setDeleting] = React.useState(null);
  const [form, setForm] = React.useState({});
  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const filtered = items.filter(item =>
    !q || Object.values(item).some(v => String(v).toLowerCase().includes(q.toLowerCase()))
  );

  const persist = (updated) => { setItems(updated); save(storageKey, updated); };

  const handleAdd = () => {
    const required = fields.filter(f=>f.required);
    for (const f of required) { if (!form[f.key]) { alert(f.label+" is required"); return; } }
    const item = { id: Date.now(), ...newItem, ...form };
    persist([...items, item]);
    setAdding(false); setForm({});
  };

  const handleEdit = () => {
    persist(items.map(i => i.id === editing.id ? { ...i, ...form } : i));
    setEditing(null); setForm({});
  };

  const handleDelete = () => {
    persist(items.filter(i => i.id !== deleting.id));
    setDeleting(null);
  };

  return (
    <div>
      <div className="table-header">
        <h3>{title} ({filtered.length})</h3>
        <div className="table-header-actions">
          <div style={{ position:"relative" }}>
            <Search size={15} style={{ position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#b0b7c3" }} />
            <input className="admin-search-input" style={{ paddingLeft:32 }} placeholder={"Search "+title.toLowerCase()+"..."} value={q} onChange={e=>setQ(e.target.value)} />
          </div>
          <button className="admin-add-btn" onClick={()=>{ setForm({...newItem}); setAdding(true); }}>
            <Plus size={14} /> Add {title.replace(/s$/,"")}
          </button>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map(c=><th key={c.key}>{c.label}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                {columns.map(c => (
                  <td key={c.key} style={{ fontSize:13 }}>
                    {c.render ? c.render(item) : (item[c.key] ?? "—")}
                  </td>
                ))}
                <td>
                  <div className="table-actions">
                    <button className="action-btn edit" title="Edit" onClick={()=>{ setForm({...item}); setEditing(item); }}><Edit size={13}/></button>
                    <button className="action-btn delete" title="Delete" onClick={()=>setDeleting(item)}><Trash2 size={13}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {adding && <FormModal title={"Add "+title.replace(/s$/,"")} fields={fields} values={form} onChange={set} onSave={handleAdd} onClose={()=>{ setAdding(false); setForm({}); }} />}
      {editing && <FormModal title={"Edit: "+(editing.name||editing.title||"")} fields={fields} values={form} onChange={set} onSave={handleEdit} onClose={()=>{ setEditing(null); setForm({}); }} />}
      {deleting && <ConfirmModal message={"Delete "+(deleting.name||deleting.title||"this item")+"?"} onConfirm={handleDelete} onClose={()=>setDeleting(null)} />}
    </div>
  );
}
`;
fs.appendFileSync("src/pages/Admin/AdminDashboard.js", crudTabs);
console.log("crud tab done");
