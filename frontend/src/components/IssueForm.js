import React, { useState } from 'react';
import axios from 'axios';

function IssueForm({ token }) {
  const [form, setForm] = useState({ title: '', description: '' });

  const submitIssue = async (e) => {
    e.preventDefault();
    await axios.post('https://cit4.onrender.com/api/issues', form, {
      headers: { Authorization: token },
    });
    alert('Issue submitted');
  };

  return (
    <form onSubmit={submitIssue}>
      <input placeholder="Title" onChange={e => setForm({ ...form, title: e.target.value })} />
      <textarea placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} />
      <button type="submit">Submit Issue</button>
    </form>
  );
}

export default IssueForm;
