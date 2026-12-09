import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, FolderKanban, Plus, Users, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/DealHelpers';

export const CollaborationPage: React.FC = () => {
  const {
    state,
    currentUser,
    createStudyGroup,
    toggleJoinStudyGroup,
    createProject,
    applyToProject,
  } = useStore();
  const location = useLocation();

  const [tab, setTab] = useState<'groups' | 'projects'>(
    location.pathname.includes('projects') ? 'projects' : 'groups'
  );

  useEffect(() => {
    if (location.pathname.includes('projects')) setTab('projects');
    else if (location.pathname.includes('groups')) setTab('groups');
  }, [location.pathname]);

  const [showGroupModal, setShowGroupModal] = useState(false);
  const [gName, setGName] = useState('');
  const [gCourse, setGCourse] = useState('');
  const [gSchedule, setGSchedule] = useState('Thursdays · 6:30 PM');
  const [gMode, setGMode] = useState<'Online' | 'Library' | 'Hybrid'>('Hybrid');
  const [gMax, setGMax] = useState(10);
  const [gDesc, setGDesc] = useState('');
  const [gTopics, setGTopics] = useState('');

  const [showProjectModal, setShowProjectModal] = useState(false);
  const [pTitle, setPTitle] = useState('');
  const [pSummary, setPSummary] = useState('');
  const [pRoles, setPRoles] = useState('');
  const [pStack, setPStack] = useState('');
  const [pStage, setPStage] = useState<'Idea' | 'Prototype' | 'Beta'>('Idea');

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    createStudyGroup({
      name: gName.trim(),
      course: gCourse.trim(),
      schedule: gSchedule.trim(),
      mode: gMode,
      maxMembers: Number(gMax) || 8,
      description: gDesc.trim(),
      topics: gTopics
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setGName('');
    setGCourse('');
    setGDesc('');
    setGTopics('');
    setShowGroupModal(false);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    createProject({
      title: pTitle.trim(),
      summary: pSummary.trim(),
      rolesNeeded: pRoles
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
      stack: pStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      stage: pStage,
    });
    setPTitle('');
    setPSummary('');
    setPRoles('');
    setPStack('');
    setShowProjectModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Study Groups & Project Collaboration"
        subtitle="Find reliable study partners for weekly problem sets or team up with student builders across majors."
        action={
          tab === 'groups' ? (
            <button
              type="button"
              onClick={() => setShowGroupModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Start Study Group</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowProjectModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Pitch a Project</span>
            </button>
          )
        }
      />

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('groups')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg min-h-[40px] ${
            tab === 'groups'
              ? 'bg-indigo-700 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Study Groups ({state.studyGroups.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('projects')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg min-h-[40px] ${
            tab === 'projects'
              ? 'bg-indigo-700 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300'
          }`}
        >
          <FolderKanban className="w-4 h-4" />
          <span>Project Collaboration ({state.projects.length})</span>
        </button>
      </div>

      {tab === 'groups' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.studyGroups.map((grp) => {
            const joined = grp.memberIds.includes(currentUser.id);
            return (
              <div
                key={grp.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-indigo-700">{grp.course}</span>
                    <span>{grp.mode}</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {grp.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {grp.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{grp.schedule}</span>
                    </p>
                    <p>
                      <strong className="text-slate-800">Topics:</strong>{' '}
                      {grp.topics.join(' · ')}
                    </p>
                    <p className="tabular-nums text-slate-500">
                      {grp.memberIds.length} / {grp.maxMembers} members · {grp.university}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleJoinStudyGroup(grp.id)}
                  className={`mt-5 w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[44px] ${
                    joined
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-indigo-700 text-white hover:bg-indigo-800'
                  }`}
                >
                  {joined ? 'Joined · Leave Group' : 'Join Study Group'}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.projects.map((proj) => {
            const applied = proj.applicantIds.includes(currentUser.id);
            return (
              <div
                key={proj.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">
                      Stage: {proj.stage}
                    </span>
                    <span className="tabular-nums">{proj.membersCount} members</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {proj.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {proj.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
                    <p>
                      <strong className="text-slate-800">Roles Needed:</strong>{' '}
                      {proj.rolesNeeded.join(' · ')}
                    </p>
                    <p>
                      <strong className="text-slate-800">Stack / Focus:</strong>{' '}
                      {proj.stack.join(' · ')}
                    </p>
                    <p className="text-slate-500">
                      Lead: {proj.leadName} · {proj.university}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => applyToProject(proj.id)}
                  className={`mt-5 w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[44px] ${
                    applied
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-indigo-700 text-white hover:bg-indigo-800'
                  }`}
                >
                  {applied ? 'Interest Sent (Withdraw)' : 'Express Interest to Join'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Study Group Modal */}
      {showGroupModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Create a Study Group
              </h2>
              <button
                type="button"
                onClick={() => setShowGroupModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  required
                  value={gName}
                  onChange={(e) => setGName(e.target.value)}
                  placeholder="e.g., Operating Systems Lab Study Circle"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Course / Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={gCourse}
                    onChange={(e) => setGCourse(e.target.value)}
                    placeholder="CS 162"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Meeting Mode
                  </label>
                  <select
                    value={gMode}
                    onChange={(e) =>
                      setGMode(e.target.value as 'Online' | 'Library' | 'Hybrid')
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  >
                    <option value="Online">Online</option>
                    <option value="Library">Library</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Weekly Schedule
                  </label>
                  <input
                    type="text"
                    required
                    value={gSchedule}
                    onChange={(e) => setGSchedule(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Max Members
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={50}
                    value={gMax}
                    onChange={(e) => setGMax(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums min-h-[42px]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Topics (comma-separated)
                </label>
                <input
                  type="text"
                  value={gTopics}
                  onChange={(e) => setGTopics(e.target.value)}
                  placeholder="Threads, Virtual Memory, Scheduling"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={gDesc}
                  onChange={(e) => setGDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowGroupModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pitch Project Modal */}
      {showProjectModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Pitch a Student Project
              </h2>
              <button
                type="button"
                onClick={() => setShowProjectModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="e.g., DormEnergy — Smart Campus Usage Tracker"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Stage
                </label>
                <select
                  value={pStage}
                  onChange={(e) =>
                    setPStage(e.target.value as 'Idea' | 'Prototype' | 'Beta')
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                >
                  <option value="Idea">Idea</option>
                  <option value="Prototype">Prototype</option>
                  <option value="Beta">Beta</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Roles Needed (comma-separated)
                </label>
                <input
                  type="text"
                  required
                  value={pRoles}
                  onChange={(e) => setPRoles(e.target.value)}
                  placeholder="UI Designer, Backend Engineer"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tools / Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={pStack}
                  onChange={(e) => setPStack(e.target.value)}
                  placeholder="React, Python, Figma"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Project Summary
                </label>
                <textarea
                  rows={3}
                  required
                  value={pSummary}
                  onChange={(e) => setPSummary(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
