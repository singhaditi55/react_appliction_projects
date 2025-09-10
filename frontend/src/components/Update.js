import React, { useState, useEffect } from 'react';

const Update = ({ id, data, onUpdate }) => {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  useEffect(() => {
    const item = data.find(item => item.id === id);
    if (item) {
      setName(item.name);
      setValue(item.value);
    }
  }, [id, data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedItem = {
      id: id,
      name: name,
      value: value
    };
    onUpdate(updatedItem);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Value" />
      <button type="submit">Update Item</button>
    </form>
  );
};

export default Update;