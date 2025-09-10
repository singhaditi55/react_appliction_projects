import React, { useState } from 'react';
import List from './components/List';
import Create from './components/Create';
import Update from './components/Update';

const App = () => {
  const [data, setData] = useState([]); // Initial data state
  const [editingId, setEditingId] = useState(null);

  const handleCreate = (newItem) => {
    setData([...data, newItem]);
  };

  const handleUpdate = (updatedItem) => {
    setData(data.map(item => item.id === updatedItem.id ? updatedItem : item));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id));
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  return (
    <div>
      <h1>CRUD App</h1>
      <Create onCreate={handleCreate} />
      <List 
        data={data} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
      {editingId && <Update id={editingId} data={data} onUpdate={handleUpdate} />}
    </div>
  );
}

export default App;
