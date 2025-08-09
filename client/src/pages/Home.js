import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

function JobCard({job}){
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>{job.title} <small className="text-muted">at {job.company}</small></h5>
        <p className="mb-1"><strong>Location:</strong> {job.location}</p>
        <p className="mb-2">{job.description.substring(0,150)}...</p>
        <Link to={`/apply/${job._id}`} className="btn btn-primary">Apply</Link>
      </div>
    </div>
  );
}

export default function Home(){
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState('');
  const [location, setLocation] = useState('');

  const fetchJobs = async () => {
    const params = {};
    if (q) params.q = q;
    if (location) params.location = location;
    const res = await API.get('/jobs', { params });
    setJobs(res.data);
  };

  useEffect(()=> { fetchJobs(); }, []);

  return (
    <div>
      <h2>Available Jobs</h2>
      <div className="row mb-3">
        <div className="col-md-5">
          <input value={q} onChange={e=>setQ(e.target.value)} className="form-control" placeholder="Search by keyword"/>
        </div>
        <div className="col-md-5">
          <input value={location} onChange={e=>setLocation(e.target.value)} className="form-control" placeholder="Filter by location"/>
        </div>
        <div className="col-md-2">
          <button className="btn btn-secondary w-100" onClick={fetchJobs}>Search</button>
        </div>
      </div>

      {jobs.length === 0 ? <p>No jobs found.</p> : jobs.map(j => <JobCard key={j._id} job={j} />)}
    </div>
  );
}
