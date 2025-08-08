import React, { useEffect, useState } from 'react';
import axios from 'axios';

function IssueList({ token, role }) {
  const [issues, setIssues] = useState([]);

  const fetchIssues = async () => {
    const res = await axios.get('https://cit4.onrender.com/api/issues', {
      headers: { Authorization: token },
    });
    setIssues(res.data);
  };

  const updateStatus = async (id) => {
    await axios.put(`https://cit4.onrender.com/api/issues/${id}`, { status: 'Resolved' }, {
      headers: { Authorization: token },
    });
    fetchIssues();
  };

  const deleteIssue = async (id) => {
    await axios.delete(`https://cit4.onrender.com/api/issues/${id}`, {
      headers: { Authorization: token },
    });
    fetchIssues();
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <ul>
      {issues.map(issue => (
        <li key={issue.id}>
          <b>{issue.title}</b>: {issue.description} - [{issue.status}]
          {role === 'admin' && (
            <>
              <button onClick={() => updateStatus(issue.id)}>Mark Resolved</button>
              <button onClick={() => deleteIssue(issue.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default IssueList;
