import { FormEvent, useEffect, useState } from 'react';
import { Briefcase, GraduationCap, Sparkles, UserCheck, Users, X } from 'lucide-react';
import { CampusDesignation, StudentProfile } from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface StudentAuthModalProps {
  isOpen: boolean;
  canClose: boolean;
  initialProfile: StudentProfile | null;
  onSave: (profile: StudentProfile) => void;
  onClose: () => void;
}

const DEPARTMENTS = ['CSE', 'IT', 'TT', 'APM', 'OFFICE', 'LAB'];

export function StudentAuthModal({
  isOpen,
  canClose,
  initialProfile,
  onSave,
  onClose,
}: StudentAuthModalProps) {
  const { t } = useLanguage();
  const [memberType, setMemberType] = useState<CampusDesignation>(
    initialProfile?.memberType ?? 'student'
  );
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [rollNo, setRollNo] = useState(initialProfile?.rollNo ?? '');
  const [department, setDepartment] = useState(initialProfile?.department ?? 'CSE');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMemberType(initialProfile?.memberType ?? 'student');
      setName(initialProfile?.name ?? '');
      setRollNo(initialProfile?.rollNo ?? '');
      setDepartment(initialProfile?.department ?? 'CSE');
      setError(null);
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanRoll = rollNo.trim().toUpperCase();
    const cleanDept = department.trim().toUpperCase() || 'CSE';

    if (!cleanName || !cleanRoll) {
      setError(t.errMissingMemberFields);
      return;
    }

    onSave({
      name: cleanName,
      rollNo: cleanRoll,
      department: cleanDept,
      memberType,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-auth-title"
      onClick={() => {
        if (canClose) onClose();
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-gold-primary/40 bg-obsidian-card/95 backdrop-blur-xl text-cream-text shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 bg-obsidian-elevated/90 border-b border-glass-border flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-paid-bg border border-paid-green/40 flex items-center justify-center text-paid-green shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="student-auth-title" className="font-serif text-[20px] font-bold text-cream-text">
                {t.profileModalTitle}
              </h2>
              <p className="text-[12px] text-muted-sand">
                {t.profileModalSub}
              </p>
            </div>
          </div>
          {canClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close member profile"
              className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setMemberType('student')}
              className={`min-h-[38px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                memberType === 'student'
                  ? 'border-gold-primary bg-gold-primary/15 text-gold-primary'
                  : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.roleStudent}</span>
            </button>
            <button
              type="button"
              onClick={() => setMemberType('professor')}
              className={`min-h-[38px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                memberType === 'professor'
                  ? 'border-amber-accent bg-amber-950/50 text-amber-200'
                  : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.roleProfessor}</span>
            </button>
            <button
              type="button"
              onClick={() => setMemberType('staff')}
              className={`min-h-[38px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                memberType === 'staff'
                  ? 'border-paid-green bg-paid-bg text-paid-green'
                  : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.roleStaff}</span>
            </button>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-gold-soft">
              {memberType === 'professor'
                ? t.labelProfessorName
                : memberType === 'staff'
                  ? t.labelStaffName
                  : t.labelStudentName}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                memberType === 'professor'
                  ? 'e.g. Prof. Debasis Sen'
                  : memberType === 'staff'
                    ? 'e.g. Subhashis Mondal'
                    : 'e.g. Arnab Chatterjee'
              }
              className="w-full rounded-xl border border-glass-border bg-obsidian px-3.5 py-3 text-[14px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-gold-soft">
              {memberType === 'student' ? t.labelRollNo : t.labelFacultyStaffId}
            </span>
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              placeholder={
                memberType === 'professor'
                  ? 'e.g. GCETTS-FAC-014'
                  : memberType === 'staff'
                    ? 'e.g. GCETTS-STF-032'
                    : 'e.g. GCETTS-CS24-109'
              }
              className="w-full rounded-xl border border-glass-border bg-obsidian px-3.5 py-3 font-mono text-[13px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-gold-soft">{t.labelDeptSection}</span>
            <div className="flex flex-wrap gap-1.5">
              {DEPARTMENTS.map((dept) => {
                const active = department.toUpperCase() === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartment(dept)}
                    className={`px-3 py-1.5 rounded-lg text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'border-paid-green bg-paid-bg text-paid-green'
                        : 'border-glass-border bg-obsidian text-muted-sand hover:border-gold-primary/60 hover:text-cream-text'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-label="Department name"
                placeholder="Other"
                className="flex-1 min-w-[85px] rounded-lg border border-glass-border bg-obsidian px-3 py-1.5 text-[12px] text-cream-text uppercase focus:border-gold-primary focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-[12px] text-amber-accent font-medium">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="submit"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-gold-primary text-obsidian text-[14px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.saveProfileContinue}</span>
            </button>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onSave({
                    name: 'Arnab Chatterjee',
                    rollNo: 'GCETTS-CS24-109',
                    department: 'CSE',
                    memberType: 'student',
                  })
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 rounded-xl border border-paid-green/40 bg-paid-bg/70 text-paid-green text-[11px] font-semibold hover:bg-paid-bg transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>{t.roleStudent}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSave({
                    name: 'Prof. Debasis Sen',
                    rollNo: 'GCETTS-FAC-014',
                    department: 'CSE',
                    memberType: 'professor',
                  })
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 rounded-xl border border-amber-accent/40 bg-amber-950/40 text-amber-200 text-[11px] font-semibold hover:bg-amber-950/60 transition-colors cursor-pointer"
              >
                <span>{t.roleProfessor}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSave({
                    name: 'Subhashis Mondal',
                    rollNo: 'GCETTS-STF-032',
                    department: 'LAB',
                    memberType: 'staff',
                  })
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 rounded-xl border border-gold-primary/40 bg-gold-primary/10 text-gold-soft text-[11px] font-semibold hover:bg-gold-primary/20 transition-colors cursor-pointer"
              >
                <span>{t.roleStaff}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
