import { useState } from "react";

const DEFAULT_JOBS = ["Web Developer", "Software Engineer", "IT Specialist"];

function isStringValue(value) {
  const trimmed = value.trim();
  if (trimmed === "") return false;
  return Number.isNaN(Number(trimmed));
}

function ageError(value) {
  const trimmed = value.trim();
  if (trimmed === "" || Number.isNaN(Number(trimmed))) {
    return "Must me a number";
  }
  if (Number(trimmed) < 18) {
    return "Must be 18 years of age and above";
  }
  return "";
}

function TextFields({
  name,
  age,
  address,
  customJob,
  showNameError,
  showAgeError,
  ageMessage,
  showAddressError,
  showCustomError,
  onName,
  onAge,
  onAddress,
  onCustomJob,
}) {
  return (
    <div className="fields">
      <label className="field">
        <span>Name</span>
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Your name"
          onChange={onName}
        />
        {showNameError && <p className="error">Must me be a string</p>}
      </label>

      <label className="field">
        <span>Age</span>
        <input
          type="text"
          name="age"
          inputMode="decimal"
          value={age}
          placeholder="18"
          onChange={onAge}
        />
        {showAgeError && <p className="error">{ageMessage}</p>}
      </label>

      <label className="field">
        <span>Address</span>
        <textarea
          name="address"
          rows={4}
          value={address}
          placeholder="Street, city"
          onChange={onAddress}
        />
        {showAddressError && <p className="error">Must me be a string</p>}
      </label>

      <label className="field">
        <span>CustomJob</span>
        <input
          type="text"
          name="customJob"
          value={customJob}
          placeholder="Type a job, then click AddJob"
          onChange={onCustomJob}
        />
        {showCustomError && <p className="error">Must me be a string</p>}
      </label>
    </div>
  );
}

function EmployedCheck({ checked, onChange }) {
  return (
    <label className="check">
      <input
        type="checkbox"
        name="isEmployed"
        checked={checked}
        onChange={onChange}
      />
      <span>IsEmployed?</span>
    </label>
  );
}

function JobDropdown({ jobs, selectedJob, onChange }) {
  return (
    <label className="field">
      <span>List of Jobs</span>
      <select name="job" value={selectedJob} onChange={onChange}>
        {jobs.map((job) => (
          <option key={job} value={job}>
            {job}
          </option>
        ))}
      </select>
    </label>
  );
}

function FormActions({ onAddJob }) {
  return (
    <div className="actions">
      <button type="button" className="button secondary" onClick={onAddJob}>
        AddJob
      </button>
      <button type="submit" className="button primary">
        Submit
      </button>
    </div>
  );
}

export default function Content() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [customJob, setCustomJob] = useState("");
  const [isEmployed, setIsEmployed] = useState(false);
  const [jobs, setJobs] = useState(DEFAULT_JOBS);
  const [selectedJob, setSelectedJob] = useState(DEFAULT_JOBS[0]);
  const [touched, setTouched] = useState({
    name: false,
    age: false,
    address: false,
    customJob: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const nameInvalid = !isStringValue(name);
  const addressInvalid = !isStringValue(address);
  const customInvalid = !isStringValue(customJob);
  const ageMessage = ageError(age);

  const showNameError = (touched.name || submitAttempted) && nameInvalid;
  const showAgeError = (touched.age || submitAttempted) && ageMessage !== "";
  const showAddressError = (touched.address || submitAttempted) && addressInvalid;
  const showCustomError = (touched.customJob || submitAttempted) && customInvalid;

  const formIsValid =
    !nameInvalid && !addressInvalid && !customInvalid && ageMessage === "";

  function markTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }));
    setSubmitted(null);
  }

  function handleEmployedChange(event) {
    const checked = event.target.checked;
    setIsEmployed(checked);
    setSubmitted(null);
    if (!checked) return;
    setSelectedJob((current) => current || jobs[0] || "");
  }

  function handleAddJob() {
    setSubmitted(null);
    setTouched((current) => ({ ...current, customJob: true }));
    if (!isStringValue(customJob)) return;

    const nextJob = customJob.trim();
    const existing = jobs.find(
      (job) => job.toLowerCase() === nextJob.toLowerCase()
    );
    if (existing) {
      setSelectedJob(existing);
      return;
    }
    setJobs((current) => [...current, nextJob]);
    setSelectedJob(nextJob);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);
    setTouched({
      name: true,
      age: true,
      address: true,
      customJob: true,
    });

    if (!formIsValid) {
      setSubmitted(null);
      return;
    }

    setSubmitted({
      name: name.trim(),
      age: Number(age.trim()),
      address: address.trim(),
      isEmployed,
      job: isEmployed ? selectedJob : "Not employed",
    });
  }

  return (
    <main className="content">
      <h2>Create your registration</h2>
      <p className="content-lead">
        A message appears under a field when its value is not valid. Submit is
        accepted only when every field is valid.
      </p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <TextFields
          name={name}
          age={age}
          address={address}
          customJob={customJob}
          showNameError={showNameError}
          showAgeError={showAgeError}
          ageMessage={ageMessage}
          showAddressError={showAddressError}
          showCustomError={showCustomError}
          onName={(event) => {
            setName(event.target.value);
            markTouched("name");
          }}
          onAge={(event) => {
            setAge(event.target.value);
            markTouched("age");
          }}
          onAddress={(event) => {
            setAddress(event.target.value);
            markTouched("address");
          }}
          onCustomJob={(event) => {
            setCustomJob(event.target.value);
            markTouched("customJob");
          }}
        />
        <EmployedCheck checked={isEmployed} onChange={handleEmployedChange} />
        {isEmployed && (
          <JobDropdown
            jobs={jobs}
            selectedJob={selectedJob}
            onChange={(event) => {
              setSelectedJob(event.target.value);
              setSubmitted(null);
            }}
          />
        )}
        <FormActions onAddJob={handleAddJob} />
      </form>

      {submitted && (
        <section className="result" aria-live="polite">
          <h3>Registration submitted</h3>
          <dl>
            <div>
              <dt>Name</dt>
              <dd>{submitted.name}</dd>
            </div>
            <div>
              <dt>Age</dt>
              <dd>{submitted.age}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{submitted.address}</dd>
            </div>
            <div>
              <dt>IsEmployed?</dt>
              <dd>{submitted.isEmployed ? "Yes" : "No"}</dd>
            </div>
            <div>
              <dt>Job</dt>
              <dd>{submitted.job}</dd>
            </div>
          </dl>
        </section>
      )}
    </main>
  );
}
