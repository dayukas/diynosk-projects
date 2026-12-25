import { useState } from 'react';
import type { User } from 'firebase/auth';
import type { DsProject, TeamMemberProfile } from '../types/project';

interface TeamSectionProps {
  profiles: TeamMemberProfile[];
  projects: DsProject[];
  currentUser: User | null;
  onFilterByAuthor: (handle: string) => void;
  onSaveProfile: (profile: {
    displayName: string;
    role: string;
    specialty: string;
    bio: string;
  }) => Promise<void>;
}

export function TeamSection({
  profiles,
  projects,
  currentUser,
  onFilterByAuthor,
  onSaveProfile,
}: TeamSectionProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const existingMine = currentUser
    ? profiles.find((p) => p.uid === currentUser.uid)
    : undefined;

  const [displayName, setDisplayName] = useState(
    existingMine?.displayName || currentUser?.displayName || '',
  );
  const [role, setRole] = useState(existingMine?.role || 'Co-Founder · Diynosk');
  const [specialty, setSpecialty] = useState(
    existingMine?.specialty || 'Applied Machine Learning & Data Engineering',
  );
  const [bio, setBio] = useState(
    existingMine?.bio || 'Researching reproducible machine learning systems at Diynosk.',
  );
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleOpenEdit = () => {
    setDisplayName(existingMine?.displayName || currentUser?.displayName || '');
    setRole(existingMine?.role || 'Co-Founder · Diynosk');
    setSpecialty(existingMine?.specialty || 'Applied Machine Learning & Data Engineering');
    setBio(
      existingMine?.bio || 'Researching reproducible machine learning systems at Diynosk.',
    );
    setErrorMsg('');
    setEditingProfile(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim().length < 2 || role.trim().length < 2 || bio.trim().length < 5) {
      setErrorMsg('Please fill out name, role, and a bio (at least 5 characters).');
      return;
    }
    setSaving(true);
    setErrorMsg('');
    try {
      await onSaveProfile({ displayName, role, specialty, bio });
      setEditingProfile(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="team" className="py-16 border-t border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-blue-600 mb-2">Team Diynosk</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Two brothers building open DS systems
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every project published here includes dataset provenance, ablation notes, and reproducible Python or SQL code.
            </p>
          </div>

          {currentUser && (
            <button
              type="button"
              onClick={handleOpenEdit}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors cursor-pointer"
            >
              Update My Team Profile
            </button>
          )}
        </div>

        {editingProfile && currentUser && (
          <form
            onSubmit={handleSubmit}
            className="mb-10 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Edit Collaborator Profile
              </h3>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium">{errorMsg}</p>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Display Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={60}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="profile-role" className="block text-xs font-medium text-slate-700 mb-1">
                  Role
                </label>
                <input
                  id="profile-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  maxLength={60}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label htmlFor="profile-specialty" className="block text-xs font-medium text-slate-700 mb-1">
                Primary Focus
              </label>
              <input
                id="profile-specialty"
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                maxLength={120}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label htmlFor="profile-bio" className="block text-xs font-medium text-slate-700 mb-1">
                Bio
              </label>
              <textarea
                id="profile-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={400}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {profiles.map((member) => {
            const memberCount = projects.filter(
              (p) =>
                p.authorId === member.uid ||
                p.authorName.toLowerCase() === member.displayName.toLowerCase(),
            ).length;

            return (
              <article
                key={member.uid}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={member.displayName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-slate-600 bg-slate-100">
                      {member.displayName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-1">{member.role}</p>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
                    {member.displayName}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 mb-3">{member.specialty}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{member.bio}</p>

                  <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
                    <span className="font-mono tabular-nums text-slate-500">
                      {memberCount} published {memberCount === 1 ? 'project' : 'projects'}
                    </span>
                    {member.handle && (
                      <button
                        type="button"
                        aria-label={`Filter projects by ${member.displayName}`}
                        onClick={() => onFilterByAuthor(member.handle!)}
                        className="font-medium text-slate-800 hover:text-blue-600 hover:underline underline-offset-4 cursor-pointer"
                      >
                        Filter projects
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* About Lab section */}
        <div
          id="about"
          className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid md:grid-cols-3 gap-8"
        >
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 mb-2">
              01. Reproducible Splits
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We report out-of-time and stratified validation splits with explicit dataset sizes so metrics remain comparable.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 mb-2">
              02. Latency Measured
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every architecture notes real inference latency alongside accuracy to surface practical deployment trade-offs.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 mb-2">
              03. Built Together
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Both Diynosk founders sign in with Google to publish new notebooks, update benchmarks, and sync across devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
