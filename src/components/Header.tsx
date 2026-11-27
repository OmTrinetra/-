import { ChefHat, LogOut, QrCode, ShieldAlert, Smartphone, UserCircle2, Wallet } from 'lucide-react';
import { AppRole, StudentProfile } from '../data/menu';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

interface HeaderProps {
  role: AppRole;
  studentProfile: StudentProfile | null;
  authorityName: string;
  walletBalance?: number;
  onOpenWallet?: () => void;
  onOpenProfileModal: () => void;
  onOpenActivePasses: () => void;
  onOpenFeedback?: () => void;
  activePassCount: number;
  readyPassCount: number;
  onSwitchRole: () => void;
  onLogout: () => void;
}

export function Header({
  role,
  studentProfile,
  authorityName,
  walletBalance = 0,
  onOpenWallet,
  onOpenProfileModal,
  onOpenActivePasses,
  onOpenFeedback,
  activePassCount,
  readyPassCount,
  onSwitchRole,
  onLogout,
}: HeaderProps) {
  const { t } = useLanguage();
  const isAuthority = role === 'authority';

  const roleText =
    studentProfile?.memberType === 'professor'
      ? t.roleProfessor
      : studentProfile?.memberType === 'staff'
        ? t.roleStaff
        : t.roleStudent;

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b ${
        isAuthority
          ? 'bg-obsidian-elevated/95 border-amber-accent/40'
          : 'bg-obsidian/92 border-glass-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2 sm:gap-3">
        {/* Official GCETTS আবর্তন Headboard Logo & Nostalgic Caption */}
        <a href="#top" className="flex items-center gap-2.5 min-w-0 group">
          <div
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border bg-obsidian-elevated flex items-center justify-center shrink-0 shadow-sm ${
              isAuthority ? 'border-amber-accent' : 'border-gold-primary'
            }`}
          >
            <svg width="26" height="26" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                stroke={isAuthority ? '#E58E26' : '#E2B455'}
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <path
                d="M9 22 C9 15, 27 15, 27 22 Z"
                stroke={isAuthority ? '#E58E26' : '#E2B455'}
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="18" cy="13" r="1.6" fill={isAuthority ? '#E58E26' : '#E2B455'} />
              <path
                d="M7 24.5 H29"
                stroke={isAuthority ? '#E58E26' : '#E2B455'}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <text
                x="18"
                y="21"
                textAnchor="middle"
                fill="#FAF6EE"
                fontSize="8.5"
                fontFamily="Noto Sans Bengali, sans-serif"
                fontWeight="700"
              >
                আ
              </text>
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className={`font-bengali text-[19px] sm:text-[21px] leading-none font-bold whitespace-nowrap ${
                  isAuthority ? 'text-amber-accent' : 'text-gold-primary'
                }`}
              >
                আবর্তন
              </span>
              <span
                className={`hidden md:inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-semibold tracking-wide whitespace-nowrap ${
                  isAuthority
                    ? 'border-amber-accent/50 bg-amber-950/40 text-amber-200'
                    : 'border-gold-primary/40 bg-obsidian-elevated text-gold-soft'
                }`}
              >
                {isAuthority ? t.roleAuthorityBadge : t.roleCampusBadge}
              </span>
            </div>
            <p className="font-bengali text-[10.5px] sm:text-[12px] leading-[1.35] text-gold-soft/90 mt-0.5 truncate max-w-[140px] sm:max-w-none">
              {t.brandCaption}
              {isAuthority ? ` • ${authorityName}` : ''}
            </p>
          </div>
        </a>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher compact={true} />

          {!isAuthority && (
            <>
              <button
                type="button"
                onClick={onOpenProfileModal}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-full border border-glass-border bg-obsidian-elevated/90 hover:border-gold-primary/70 text-[12px] text-cream-text transition-colors cursor-pointer"
                title={t.profileModalTitle}
              >
                <UserCircle2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                {studentProfile ? (
                  <span className="max-w-[70px] sm:max-w-[170px] truncate font-medium">
                    <span className="sm:hidden">{studentProfile.name.split(' ')[0]}</span>
                    <span className="hidden sm:inline">
                      {roleText} · {studentProfile.name.split(' ')[0]}
                    </span>
                  </span>
                ) : (
                  <span className="font-semibold text-gold-soft">{t.tabCampusMember}</span>
                )}
              </button>

              {onOpenWallet && (
                <button
                  type="button"
                  onClick={onOpenWallet}
                  title={t.walletTitle}
                  aria-label={`${t.walletTitle}: ₹${walletBalance}`}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-full border border-gold-primary/50 bg-gold-primary/12 text-gold-soft hover:bg-gold-primary hover:text-obsidian text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Wallet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">₹{walletBalance}</span>
                </button>
              )}

              {onOpenFeedback && (
                <button
                  type="button"
                  onClick={onOpenFeedback}
                  title={t.anonReportBtn}
                  aria-label={t.anonReportBtn}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-full border border-paid-green/45 bg-paid-bg/70 text-paid-green hover:bg-paid-green hover:text-obsidian text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden xl:inline">{t.anonReportBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenActivePasses}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  readyPassCount > 0
                    ? 'bg-paid-green text-obsidian hover:bg-paid-green/90'
                    : 'bg-gold-primary text-obsidian hover:bg-gold-hover'
                }`}
              >
                <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t.myBillsPassesBtn}</span>
                <span className="sm:hidden">{t.billsShort}</span>
                {activePassCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-obsidian/20 font-mono text-[11px] font-bold tabular-nums">
                    {activePassCount}
                  </span>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onSwitchRole}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-full border text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAuthority
                ? 'border-gold-primary bg-gold-primary text-obsidian hover:bg-gold-hover'
                : 'border-glass-border bg-obsidian-card text-muted-sand hover:border-amber-accent hover:text-amber-accent'
            }`}
          >
            {isAuthority ? (
              <>
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.campusViewBtn}</span>
              </>
            ) : (
              <>
                <ChefHat className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden lg:inline">{t.authorityViewBtn}</span>
                <span className="lg:hidden">{t.staffShort}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onLogout}
            title={t.logoutTitle}
            aria-label={t.logoutTitle}
            className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] px-2.5 rounded-full border border-glass-border bg-obsidian-card text-muted-sand hover:text-cream-text hover:border-gold-primary/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
