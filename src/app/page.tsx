"use client";

import { useState, type FormEvent } from "react";

const previewApplications = [
  { company: "Northstar Labs", role: "Product Designer", status: "Interview", tone: "blue" },
  { company: "Meridian Health", role: "UX Research Intern", status: "Applied", tone: "slate" },
  { company: "Atlas Finance", role: "Design Associate", status: "In review", tone: "green" },
];

const applicationStatuses = ["Interested", "Applied", "Interviewing", "Offer", "Rejected"] as const;
type ApplicationStatus = (typeof applicationStatuses)[number];

type JobApplication = {
  id: string;
  companyName: string;
  jobPosition: string;
  applicationDate: string | null;
  dateAdded: string;
  status: ApplicationStatus;
};

type FormErrors = {
  companyName?: string;
  jobPosition?: string;
  applicationDate?: string;
  applicationStatus?: string;
};

function isValidApplicationDate(value: string) {
  if (!value) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getApplicationDateError(value: string) {
  if (!value) {
    return "Please enter an application date.";
  }
  if (!isValidApplicationDate(value)) {
    return "Please enter a valid application date.";
  }
  if (value > getTodayDateString()) {
    return "Application date cannot be in the future.";
  }
  return "";
}

function formatApplicationDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Home() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [companyName, setCompanyName] = useState("");
  const [jobPosition, setJobPosition] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState<ApplicationStatus>("Interested");
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [editingApplicationId, setEditingApplicationId] = useState<string | null>(null);
  const [editedStatus, setEditedStatus] = useState<ApplicationStatus>("Interested");
  const [editedApplicationDate, setEditedApplicationDate] = useState("");
  const [editApplicationDateError, setEditApplicationDateError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const errors: FormErrors = {};

    if (!companyName.trim()) {
      errors.companyName = "Please enter a company name.";
    }
    if (!jobPosition.trim()) {
      errors.jobPosition = "Please enter a job position.";
    }
    const applicationDateError =
      applicationStatus === "Interested"
        ? ""
        : getApplicationDateError(applicationDate);
    if (applicationDateError) {
      errors.applicationDate = applicationDateError;
    }
    if (!applicationStatuses.includes(applicationStatus)) {
      errors.applicationStatus = "Please select a valid application status.";
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setApplications((currentApplications) => [
      ...currentApplications,
      {
        id: crypto.randomUUID(),
        companyName: companyName.trim(),
        jobPosition: jobPosition.trim(),
        applicationDate: applicationDate || null,
        dateAdded: getTodayDateString(),
        status: applicationStatus,
      },
    ]);
    setCompanyName("");
    setJobPosition("");
    setApplicationDate("");
    setApplicationStatus("Interested");
  }

  function startEditingApplication(application: JobApplication) {
    setEditingApplicationId(application.id);
    setEditedStatus(application.status);
    setEditedApplicationDate(
      application.status === "Interested" ? "" : application.applicationDate ?? "",
    );
    setEditApplicationDateError("");
  }

  function saveApplicationStatus(applicationId: string) {
    if (!applicationStatuses.includes(editedStatus)) {
      return;
    }

    if (editedStatus !== "Interested") {
      const error = getApplicationDateError(editedApplicationDate);
      setEditApplicationDateError(error);
      if (error) {
        return;
      }
    }

    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              status: editedStatus,
              applicationDate:
                editedStatus === "Interested" ? null : editedApplicationDate,
            }
          : application,
      ),
    );
    setEditingApplicationId(null);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white font-sans text-slate-900">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-12">
        <a href="#" className="flex items-center gap-2.5" aria-label="CareerTrack home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm shadow-blue-900/20">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path d="M5 18V6h3l4 5 4-5h3v12h-3v-7l-4 5-4-5v7H5Z" fill="currentColor" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">CareerTrack</span>
        </a>
        <nav className="flex items-center gap-5 sm:gap-8" aria-label="Main navigation">
          <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-blue-700">
            Features
          </a>
          <a
            href="#features"
            className="rounded-full bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 sm:px-5"
          >
            Get started
          </a>
        </nav>
      </header>

      <section className="relative isolate bg-slate-50">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Your next opportunity starts here
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#12264a] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
              Take Control of Your Career Journey
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Keep every job and internship application in one clear view. Stay on top of deadlines,
              follow up with confidence, and see how far you&apos;ve come.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                Get Started
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <span className="text-sm text-slate-500">A clearer path from application to offer.</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div className="absolute -left-7 top-12 h-24 w-24 rounded-3xl bg-blue-200/60" />
            <div className="absolute -bottom-7 right-8 h-28 w-28 rounded-full border-[18px] border-blue-100" />
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_24px_70px_-24px_rgba(27,65,123,0.28)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Your dashboard</p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-[#12264a]">Application overview</h2>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  This month
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-50 p-3.5">
                  <p className="text-xs font-medium text-slate-500">Applications</p>
                  <p className="mt-2 text-2xl font-bold text-[#12264a]">12</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-3.5">
                  <p className="text-xs font-medium text-blue-700">Interviews</p>
                  <p className="mt-2 text-2xl font-bold text-blue-800">03</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5">
                  <p className="text-xs font-medium text-slate-500">To follow up</p>
                  <p className="mt-2 text-2xl font-bold text-[#12264a]">02</p>
                </div>
              </div>

              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800">Recent applications</h3>
                  <span className="text-xs font-medium text-blue-700">View all</span>
                </div>
                <div className="space-y-2.5">
                  {previewApplications.map((application) => (
                    <div
                      key={application.company}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 px-3.5 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-blue-800">
                          {application.company.charAt(0)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">{application.company}</p>
                          <p className="truncate text-xs text-slate-500">{application.role}</p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          application.tone === "blue"
                            ? "bg-blue-50 text-blue-700"
                            : application.tone === "green"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {application.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Everything in one place</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#12264a] sm:text-4xl">
            Make your search work for you
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Spend less time keeping track and more time preparing for what comes next.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 3.5v3M16 3.5v3M4 9.5h16M8 13h3m-3 3h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-bold text-[#12264a]">Track Applications</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep company details, roles, and application updates organized in one easy-to-scan place.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-bold text-[#12264a]">Manage Deadlines</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep important dates and follow-ups visible so every opportunity gets the attention it deserves.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M4 19V5m0 14h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="m7 15 4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 7h3v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-bold text-[#12264a]">Monitor Progress</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              See how your search is moving forward and recognize every step toward your next role.
            </p>
          </article>
        </div>
      </section>

      <section id="application-form" className="bg-slate-50 px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Keep your search organized
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#12264a] sm:text-4xl">
              Add a New Application
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Add an opportunity to your tracker and keep all the important details close at hand.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company-name" className="mb-2 block text-sm font-semibold text-slate-700">
                  Company Name
                </label>
                <input
                  id="company-name"
                  name="companyName"
                  type="text"
                  required
                  value={companyName}
                  aria-invalid={Boolean(formErrors.companyName)}
                  aria-describedby={formErrors.companyName ? "company-name-error" : undefined}
                  onChange={(event) => {
                    const value = event.target.value;
                    setCompanyName(value);
                    if (value.trim()) {
                      setFormErrors((currentErrors) => ({ ...currentErrors, companyName: undefined }));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  placeholder="e.g. Northstar Labs"
                />
                {formErrors.companyName && (
                  <p id="company-name-error" className="mt-2 text-sm text-red-600">
                    {formErrors.companyName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="job-position" className="mb-2 block text-sm font-semibold text-slate-700">
                  Job Position
                </label>
                <input
                  id="job-position"
                  name="jobPosition"
                  type="text"
                  required
                  value={jobPosition}
                  aria-invalid={Boolean(formErrors.jobPosition)}
                  aria-describedby={formErrors.jobPosition ? "job-position-error" : undefined}
                  onChange={(event) => {
                    const value = event.target.value;
                    setJobPosition(value);
                    if (value.trim()) {
                      setFormErrors((currentErrors) => ({ ...currentErrors, jobPosition: undefined }));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  placeholder="e.g. Product Designer"
                />
                {formErrors.jobPosition && (
                  <p id="job-position-error" className="mt-2 text-sm text-red-600">
                    {formErrors.jobPosition}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="application-date" className="mb-2 block text-sm font-semibold text-slate-700">
                  Application Date
                  <span className="ml-1 font-normal text-slate-500">
                    ({applicationStatus === "Interested" ? "optional" : "required"})
                  </span>
                </label>
                <input
                  id="application-date"
                  name="applicationDate"
                  type="date"
                  required={applicationStatus !== "Interested"}
                  value={applicationDate}
                  aria-invalid={Boolean(formErrors.applicationDate)}
                  aria-describedby={formErrors.applicationDate ? "application-date-error" : undefined}
                  onChange={(event) => {
                    const value = event.target.value;
                    setApplicationDate(value);
                    if (applicationStatus === "Interested") {
                      setFormErrors((currentErrors) => ({ ...currentErrors, applicationDate: undefined }));
                    } else if (formErrors.applicationDate) {
                      const error = getApplicationDateError(value);
                      setFormErrors((currentErrors) => ({
                        ...currentErrors,
                        applicationDate: error || undefined,
                      }));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
                {formErrors.applicationDate && (
                  <p id="application-date-error" className="mt-2 text-sm text-red-600">
                    {formErrors.applicationDate}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="application-status" className="mb-2 block text-sm font-semibold text-slate-700">
                  Application Status
                </label>
                <select
                  id="application-status"
                  name="applicationStatus"
                  required
                  value={applicationStatus}
                  aria-invalid={Boolean(formErrors.applicationStatus)}
                  aria-describedby={formErrors.applicationStatus ? "application-status-error" : undefined}
                  onChange={(event) => {
                    const status = event.target.value as ApplicationStatus;
                    setApplicationStatus(status);
                    if (status === "Interested") {
                      setApplicationDate("");
                    }
                    setFormErrors((currentErrors) => ({
                      ...currentErrors,
                      applicationStatus: undefined,
                      applicationDate:
                        status === "Interested" ? undefined : currentErrors.applicationDate,
                    }));
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                >
                  {applicationStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {formErrors.applicationStatus && (
                  <p id="application-status-error" className="mt-2 text-sm text-red-600">
                    {formErrors.applicationStatus}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:w-auto"
            >
              Save Application
            </button>
          </form>

          <div className="mx-auto mt-12 max-w-3xl">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold tracking-tight text-[#12264a]">Your Applications</h3>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                {applications.length} saved
              </span>
            </div>
            {applications.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-500">
                Your saved applications will appear here.
              </p>
            ) : (
              <ul className="space-y-3">
                {applications.map((application) => {
                  return (
                    <li
                      key={application.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-semibold text-[#12264a]">{application.companyName}</p>
                          <p className="mt-1 text-sm text-slate-600">{application.jobPosition}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          {application.status !== "Interested" && application.applicationDate && (
                            <div>
                              <span className="mr-1 text-slate-500">Application date:</span>
                              <time dateTime={application.applicationDate} className="text-slate-600">
                                {formatApplicationDate(application.applicationDate)}
                              </time>
                            </div>
                          )}
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            {application.status}
                          </span>
                        </div>
                      </div>

                      {editingApplicationId === application.id ? (
                        <form
                          noValidate
                          onSubmit={(event) => {
                            event.preventDefault();
                            saveApplicationStatus(application.id);
                          }}
                          className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2"
                        >
                          <div>
                            <label
                              htmlFor={`status-${application.id}`}
                              className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                              Application Status
                            </label>
                            <select
                              id={`status-${application.id}`}
                              value={editedStatus}
                              onChange={(event) => {
                                const status = event.target.value as ApplicationStatus;
                                setEditedStatus(status);
                                if (status === "Interested") {
                                  setEditedApplicationDate("");
                                  setEditApplicationDateError("");
                                } else {
                                  setEditApplicationDateError(
                                    getApplicationDateError(editedApplicationDate),
                                  );
                                }
                              }}
                              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                            >
                              {applicationStatuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </div>

                          {editedStatus !== "Interested" && (
                            <div>
                              <label
                                htmlFor={`application-date-${application.id}`}
                                className="mb-2 block text-sm font-semibold text-slate-700"
                              >
                                Application Date
                              </label>
                              <input
                                id={`application-date-${application.id}`}
                                type="date"
                                required
                                value={editedApplicationDate}
                                aria-invalid={Boolean(editApplicationDateError)}
                                aria-describedby={
                                  editApplicationDateError
                                    ? `application-date-error-${application.id}`
                                    : undefined
                                }
                                onChange={(event) => {
                                  setEditedApplicationDate(event.target.value);
                                  setEditApplicationDateError(
                                    getApplicationDateError(event.target.value),
                                  );
                                }}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                              />
                              {editApplicationDateError && (
                                <p
                                  id={`application-date-error-${application.id}`}
                                  className="mt-2 text-sm text-red-600"
                                >
                                  {editApplicationDateError}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="flex gap-3 sm:col-span-2 sm:justify-end">
                            <button
                              type="button"
                              onClick={() => setEditingApplicationId(null)}
                              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                            >
                              Save status
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEditingApplication(application)}
                          className="mt-4 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                        >
                          Change status
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:text-left lg:px-12">
          <span className="text-sm font-bold text-[#12264a]">CareerTrack</span>
          <p className="text-xs text-slate-500">A little more clarity for your next big step.</p>
        </div>
      </footer>
    </main>
  );
}
