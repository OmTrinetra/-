import { FormEvent, useState } from 'react';
import {
  Briefcase,
  ChefHat,
  Clock,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { AppRole, CampusDesignation, StudentProfile } from '../data/menu';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

interface LoginPortalProps {
  initialRole?: AppRole;
  initialStudent: StudentProfile | null;
  onLoginStudent: (profile: StudentProfile) => void;
  onLoginAuthority: (staffName: string) => void;
}

const STUDENT_DEPTS = ['CSE', 'IT', 'TT', 'APM'];
const FACULTY_STAFF_DEPTS = ['CSE', 'IT', 'TT', 'APM', 'OFFICE', 'LAB', 'LIBRARY'];

export function LoginPortal({
  initialRole = 'student',
  initialStudent,
  onLoginStudent,
  onLoginAuthority,
}: LoginPortalProps) {
  const { t } = useLanguage();
  const [roleTab, setRoleTab] = useState<AppRole>(initialRole);

  const [memberType, setMemberType] = useState<CampusDesignation>(
    initialStudent?.memberType ?? 'student'
  );
  const [name, setName] = useState(initialStudent?.name ?? '');
  const [rollNo, setRollNo] = useState(initialStudent?.rollNo ?? '');
  const [department, setDepartment] = useState(initialStudent?.department ?? 'CSE');

  const [staffName, setStaffName] = useState('Canteen Counter Lead');
  const [passcode, setPasscode] = useState('1234');
  const [error, setError] = useState<string | null>(null);

  const deptChoices = memberType === 'student' ? STUDENT_DEPTS : FACULTY_STAFF_DEPTS;

  const nameLabel =
    memberType === 'professor'
      ? t.labelProfessorName
      : memberType === 'staff'
        ? t.labelStaffName
        : t.labelStudentName;
  const namePlaceholder =
    memberType === 'professor'
      ? 'e.g. Prof. Debasis Sen'
      : memberType === 'staff'
        ? 'e.g. Subhashis Mondal'
        : 'e.g. Arnab Chatterjee';
  const idLabel = memberType === 'student' ? t.labelRollNo : t.labelFacultyStaffId;
  const idPlaceholder =
    memberType === 'professor'
      ? 'e.g. GCETTS-FAC-014'
      : memberType === 'staff'
        ? 'e.g. GCETTS-STF-032'
        : 'e.g. GCETTS-CS24-109';
  const ctaLabel =
    memberType === 'professor'
      ? t.btnEnterAsProfessor
      : memberType === 'staff'
        ? t.btnEnterAsStaff
        : t.btnEnterAsStudent;

  function handleMemberSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanId = rollNo.trim().toUpperCase();
    const cleanDept = department.trim().toUpperCase() || 'CSE';

    if (!cleanName || !cleanId) {
      setError(t.errMissingMemberFields);
      return;
    }

    setError(null);
    onLoginStudent({
      name: cleanName,
      rollNo: cleanId,
      department: cleanDept,
      memberType,
    });
  }

  function handleAuthoritySubmit(e: FormEvent) {
    e.preventDefault();
    const cleanStaff = staffName.trim() || 'Canteen Authority';
    if (passcode.trim() !== '1234') {
      setError(t.errInvalidPin);
      return;
    }
    setError(null);
    onLoginAuthority(cleanStaff);
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-cream-text justify-center items-center px-4 py-8 gap-3">
      <div className="w-full max-w-4xl flex justify-end">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-glass-border bg-obsidian-card/95 backdrop-blur-xl overflow-hidden shadow-2xl">
        {/* Left: Welcome & How It Works */}
        <section className="lg:col-span-5 p-6 sm:p-8 bg-obsidian-elevated/80 border-b lg:border-b-0 lg:border-r border-glass-border flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gold-primary bg-obsidian flex items-center justify-center shrink-0">
                <span className="font-bengali text-[18px] font-bold text-gold-primary">আ</span>
              </div>
              <div>
                <h1 className="font-bengali text-[26px] leading-none font-bold text-gold-primary">
                  আবর্তন
                </h1>
                <p className="font-bengali text-[12px] text-gold-soft mt-1">
                  “{t.brandCaption}”
                </p>
              </div>
            </div>

            <h2 className="font-serif text-[25px] sm:text-[28px] leading-[1.2] font-bold text-cream-text text-balance">
              {t.portalHeadline}
            </h2>
            <p className="text-[13px] leading-[1.55] text-muted-sand">{t.portalSub}</p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-glass-border bg-obsidian/70 p-3.5 flex items-start gap-3">
              <Zap className="w-4 h-4 text-amber-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[13px] font-semibold text-cream-text">
                  {t.portalInstantTitle}
                </p>
                <p className="text-[11px] text-muted-sand">{t.portalInstantDesc}</p>
              </div>
            </div>

            <div className="rounded-xl border border-paid-green/30 bg-paid-bg/40 p-3.5 flex items-start gap-3">
              <Clock className="w-4 h-4 text-paid-green shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[13px] font-semibold text-cream-text">
                  {t.portalPreorderTitle}
                </p>
                <p className="text-[11px] text-muted-sand">{t.portalPreorderDesc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Role Switcher & Login Form */}
        <section className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-5">
          <div
            className="grid grid-cols-2 gap-2 p-1 rounded-2xl border border-glass-border bg-obsidian"
            role="tablist"
            aria-label="Portal login role"
          >
            <button
              type="button"
              role="tab"
              aria-selected={roleTab === 'student'}
              onClick={() => {
                setRoleTab('student');
                setError(null);
              }}
              className={`min-h-[44px] rounded-xl text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                roleTab === 'student'
                  ? 'bg-gold-primary text-obsidian shadow'
                  : 'text-muted-sand hover:text-cream-text'
              }`}
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>{t.tabCampusMember}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={roleTab === 'authority'}
              onClick={() => {
                setRoleTab('authority');
                setError(null);
              }}
              className={`min-h-[44px] rounded-xl text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                roleTab === 'authority'
                  ? 'bg-amber-accent text-obsidian shadow'
                  : 'text-muted-sand hover:text-cream-text'
              }`}
            >
              <ChefHat className="w-4 h-4" aria-hidden="true" />
              <span>{t.tabAuthority}</span>
            </button>
          </div>

          {roleTab === 'student' ? (
            <form onSubmit={handleMemberSubmit} className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif text-[20px] font-bold text-cream-text">
                  {t.campusSignInTitle}
                </h3>
                <p className="text-[12px] text-muted-sand">{t.campusSignInSub}</p>
              </div>

              <div className="grid grid-cols-3 gap-2" role="group" aria-label="Select campus role">
                <button
                  type="button"
                  onClick={() => {
                    setMemberType('student');
                    setError(null);
                  }}
                  className={`min-h-[42px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    memberType === 'student'
                      ? 'border-gold-primary bg-gold-primary/15 text-gold-primary'
                      : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.roleStudent}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMemberType('professor');
                    setError(null);
                  }}
                  className={`min-h-[42px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    memberType === 'professor'
                      ? 'border-amber-accent bg-amber-950/50 text-amber-200'
                      : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.roleProfessor}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMemberType('staff');
                    setError(null);
                  }}
                  className={`min-h-[42px] px-2 rounded-xl border text-[12px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    memberType === 'staff'
                      ? 'border-paid-green bg-paid-bg text-paid-green'
                      : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.roleStaff}</span>
                </button>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-gold-soft">{nameLabel}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={namePlaceholder}
                  className="w-full min-h-[46px] rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 text-[14px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-gold-soft">{idLabel}</span>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder={idPlaceholder}
                  className="w-full min-h-[46px] rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 font-mono text-[13px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-gold-soft">
                  {memberType === 'staff' ? t.labelDeptSection : t.labelDepartment}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {deptChoices.map((dept) => {
                    const active = department.toUpperCase() === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDepartment(dept)}
                        className={`min-h-[36px] px-3 py-1 rounded-lg text-[11.5px] font-semibold border transition-colors cursor-pointer ${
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
                    className="flex-1 min-w-[85px] min-h-[36px] rounded-lg border border-glass-border bg-obsidian px-3 py-1 text-[12px] text-cream-text uppercase focus:border-gold-primary focus:outline-none"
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
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-gold-primary text-obsidian text-[14px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{ctaLabel}</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onLoginStudent({
                        name: 'Arnab Chatterjee',
                        rollNo: 'GCETTS-CS24-109',
                        department: 'CSE',
                        memberType: 'student',
                      })
                    }
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl border border-paid-green/40 bg-paid-bg/60 text-paid-green text-[11px] font-semibold hover:bg-paid-bg transition-colors cursor-pointer px-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.demoStudent}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onLoginStudent({
                        name: 'Prof. Debasis Sen',
                        rollNo: 'GCETTS-FAC-014',
                        department: 'CSE',
                        memberType: 'professor',
                      })
                    }
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl border border-amber-accent/45 bg-amber-950/35 text-amber-200 text-[11px] font-semibold hover:bg-amber-950/60 transition-colors cursor-pointer px-2"
                  >
                    <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.demoProfessor}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onLoginStudent({
                        name: 'Subhashis Mondal',
                        rollNo: 'GCETTS-STF-032',
                        department: 'LAB',
                        memberType: 'staff',
                      })
                    }
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl border border-gold-primary/45 bg-gold-primary/10 text-gold-soft text-[11px] font-semibold hover:bg-gold-primary/20 transition-colors cursor-pointer px-2"
                  >
                    <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.demoStaff}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAuthoritySubmit} className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif text-[20px] font-bold text-cream-text">
                  {t.authorityConsoleTitle}
                </h3>
                <p className="text-[12px] text-muted-sand">{t.authorityConsoleSub}</p>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-gold-soft">
                  {t.authorityStaffLabel}
                </span>
                <input
                  type="text"
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  placeholder="e.g. Canteen Counter Lead"
                  className="w-full min-h-[46px] rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 text-[14px] text-cream-text focus:border-amber-accent focus:outline-none focus:ring-2 focus:ring-amber-accent/40"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-gold-soft">
                  {t.authorityPinLabel}{' '}
                  <span className="text-muted-sand font-normal">(PIN: 1234)</span>
                </span>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="1234"
                  className="w-full min-h-[46px] rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 font-mono text-[14px] text-cream-text focus:border-amber-accent focus:outline-none focus:ring-2 focus:ring-amber-accent/40"
                />
              </label>

              {error && (
                <p role="alert" className="text-[12px] text-amber-accent font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-amber-accent text-obsidian text-[14px] font-bold hover:bg-amber-accent/90 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t.authorityLoginBtn}</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
