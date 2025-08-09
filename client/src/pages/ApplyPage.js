import React, { useState, useEffect } from 'react';
import API from '../api';
import { useParams } from 'react-router-dom';

export default function ApplyPage(){
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', resumeUrl:'' });
  const [msg, setMsg] = useState('');

  useEffect(()=>{
    API.get('/jobs').then(res=>{
      const found = res.data.find(j=>j._id === jobId);
      setJob(found);
    });
  },[jobId]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/apply/${jobId}`, form);
      setMsg('Application submitted. Good luck!');
    } catch (err){
      setMsg('Error submitting application.');
    }
  };

  if (!job) return <p>Loading job...</p>;

  return (
    <div>
      <h3>Apply to: {job.title} at {job.company}</h3>
      <p><strong>Location:</strong> {job.location}</p>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input required value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input required type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Resume URL (optional)</label>
          <input value={form.resumeUrl} onChange={e=>setForm({...form, resumeUrl: e.target.value})} className="form-control" />
        </div>
        <button className="btn btn-primary" type="submit">Submit Application</button>
      </form>
      {msg && <div className="alert alert-info mt-3">{msg}</div>}
    </div>
  );
}
