import React, { useState } from 'react';

const Create = ({ onCreate }) => {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(), // Generate a unique ID
      name: name,
      value: value
    };
    onCreate(newItem);
    setName('');
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Value" />
      <button type="submit">Add Item</button>
    </form>
  );
};

export default Create;