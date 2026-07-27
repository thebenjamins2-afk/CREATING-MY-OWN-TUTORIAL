import React, { useState, useEffect } from 'react';
import { ViewMode, UserProgress, Verb, UserProfile } from './types';
import { ALL_VERBS } from './data/verbsData';
import { INITIAL_BADGES } from './data/badgesData';
import { Navbar } from './components/Navbar';
import { VerbExplorer } from './components/VerbExplorer';
import { FlashcardsMode } from './components/FlashcardsMode';
import { WritingPracticeMode } from './components/WritingPracticeMode';
import { ListeningPracticeMode } from './components/ListeningPracticeMode';
import { MemoryGameMode } from './components/MemoryGameMode';
import { GrammarGuideView } from './components/GrammarGuideView';
import { SampleTutorialsView } from './components/SampleTutorialsView';
import { A2TutorialWorkshop } from './components/A2TutorialWorkshop';
import { ProgressDashboard } from './components/ProgressDashboard';
import { ExerciseCategoryHub } from './components/ExerciseCategoryHub';
import { KetsiLogo } from './components/KetsiLogo';
import { UserLoginModal } from './components/UserLoginModal';
import { CelebrationModal } from './components/CelebrationModal';
import { soundFx } from './utils/audio';
import { scheduleDailyCheck, requestNotificationPermission, sendLocalNotification } from './utils/notifications';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'verbmaster_user_progress_v1';
const PROFILES_STORAGE_KEY = 'verbmaster_user_profiles_v1';
const ACTIVE_PROFILE_KEY = 'verbmaster_active_profile_id_v1';

const defaultProgress: UserProgress = {
  xp: 50,
  level: 1,
  streak: 1,
  lastPracticeDate: new Date().toISOString().slice(0, 10),
  masteredVerbIds: ['v_open', 'v_close', 'v_click'],
  favoriteVerbIds: ['v_boil', 'v_charge'],
  practiceStats: {
    totalPracticed: 3,
    correctAnswers: 3,
    sentencesCreated: 0,
    listeningScore: 0,
    memoryGamesWon: 0,
    exercisesCompleted: 0,
  },
  unlockedBadges: ['first_steps'],
  notificationsEnabled: false,
  dailyNotificationTime: '09:00',
  customTutorials: [],
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>('categories');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showUserModal, setShowUserModal] = useState(false);

  // Saved user profiles
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>(() => {
    try {
      const saved = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not load user profiles:', e);
    }
    return [];
  });

  // Current active user profile
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(() => {
    try {
      const activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);
      const saved = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (activeId && saved) {
        const list: UserProfile[] = JSON.parse(saved);
        const found = list.find((p) => p.id === activeId);
        if (found) return found;
      }
    } catch (e) {
      console.warn('Could not load active profile:', e);
    }
    return null;
  });

  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not load user progress:', e);
    }
    return defaultProgress;
  });

  const [selectedVerbForLivePractice, setSelectedVerbForLivePractice] = useState<Verb | null>(null);

  // Celebration Modal State
  const [celebration, setCelebration] = useState<{
    show: boolean;
    title: string;
    subtitle: string;
    description: string;
    iconType?: 'badge' | 'levelup' | 'streak';
  } | null>(null);

  // Save to LocalStorage whenever userProgress updates
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userProgress));
    } catch (e) {
      console.warn('Could not save user progress:', e);
    }
  }, [userProgress]);

  // Daily Streak and Notification schedule check
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const lastDate = userProgress.lastPracticeDate;

    if (lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      let newStreak = userProgress.streak;

      if (lastDate === yesterday) {
        newStreak += 1;
      } else if (lastDate < yesterday) {
        newStreak = 1; // Streak reset if missed a full day
      }

      setUserProgress((prev) => ({
        ...prev,
        streak: newStreak,
        lastPracticeDate: today,
      }));
    }

    // Schedule background reminder notifications
    const cleanupNotifications = scheduleDailyCheck((msg) => {
      console.log('Daily motiv notification:', msg);
    });

    return () => cleanupNotifications();
  }, []);

  // Helper to add XP and check level-ups and badges
  const handleRewardXp = (amount: number, reason: string) => {
    setUserProgress((prev) => {
      const newXp = prev.xp + amount;
      const oldLevel = prev.level;
      const newLevel = Math.floor(newXp / 100) + 1;

      // Level Up Check
      if (newLevel > oldLevel) {
        if (soundEnabled) soundFx.play('level-up');
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
        setCelebration({
          show: true,
          title: `¡Nivel ${newLevel} Alcanzado! 🎉`,
          subtitle: '¡Subiste de Nivel!',
          description: `¡Felicidades! Has acumulado un total de ${newXp} XP con tu práctica constante.`,
          iconType: 'levelup',
        });
      }

      // Check Badges
      const updatedUnlockedBadges = [...prev.unlockedBadges];
      let newlyUnlockedBadgeName = '';

      INITIAL_BADGES.forEach((badge) => {
        if (!updatedUnlockedBadges.includes(badge.id)) {
          let unlock = false;

          if (badge.id === 'first_steps' && prev.practiceStats.totalPracticed + 1 >= 5) unlock = true;
          if (badge.id === 'verb_collector' && prev.masteredVerbIds.length >= 15) unlock = true;
          if (badge.id === 'memory_master' && prev.practiceStats.memoryGamesWon >= 2) unlock = true;
          if (badge.id === 'gold_mind' && newXp >= 500) unlock = true;

          if (unlock) {
            updatedUnlockedBadges.push(badge.id);
            newlyUnlockedBadgeName = badge.name;
          }
        }
      });

      if (newlyUnlockedBadgeName) {
        if (soundEnabled) soundFx.play('badge');
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        setCelebration({
          show: true,
          title: `¡Insignia Desbloqueada! 🏆`,
          subtitle: newlyUnlockedBadgeName,
          description: `¡Grandioso trabajo! Desbloqueaste la insignia "${newlyUnlockedBadgeName}" por tu dedidación.`,
          iconType: 'badge',
        });
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        unlockedBadges: updatedUnlockedBadges,
        practiceStats: {
          ...prev.practiceStats,
          totalPracticed: prev.practiceStats.totalPracticed + 1,
        },
      };
    });
  };

  const handleToggleMastered = (verbId: string) => {
    setUserProgress((prev) => {
      const exists = prev.masteredVerbIds.includes(verbId);
      const updated = exists
        ? prev.masteredVerbIds.filter((id) => id !== verbId)
        : [...prev.masteredVerbIds, verbId];

      if (!exists && soundEnabled) soundFx.play('correct');

      return { ...prev, masteredVerbIds: updated };
    });
  };

  const handleToggleFavorite = (verbId: string) => {
    setUserProgress((prev) => {
      const exists = prev.favoriteVerbIds.includes(verbId);
      const updated = exists
        ? prev.favoriteVerbIds.filter((id) => id !== verbId)
        : [...prev.favoriteVerbIds, verbId];

      if (!exists && soundEnabled) soundFx.play('flip');

      return { ...prev, favoriteVerbIds: updated };
    });
  };

  const handlePracticeWithVerb = (_verb: Verb) => {
    setActiveView('tutorial-workshop');
  };

  const handleSaveCustomTutorial = (title: string, content: string, feedback?: string, score?: number) => {
    setUserProgress((prev) => ({
      ...prev,
      customTutorials: [
        {
          id: `tut_${Date.now()}`,
          title,
          content,
          feedback,
          score,
          createdAt: new Date().toISOString(),
        },
        ...prev.customTutorials,
      ],
    }));
  };

  const handleMemoryGameWin = () => {
    setUserProgress((prev) => ({
      ...prev,
      practiceStats: {
        ...prev.practiceStats,
        memoryGamesWon: prev.practiceStats.memoryGamesWon + 1,
      },
    }));
  };

  const handleSelectUser = (profile: UserProfile) => {
    setCurrentProfile(profile);
    setShowUserModal(false);
    setActiveView('categories');

    // Update profiles list if new
    setUserProfiles((prev) => {
      const exists = prev.some((p) => p.id === profile.id);
      const updated = exists ? prev.map((p) => (p.id === profile.id ? profile : p)) : [profile, ...prev];
      try {
        localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(updated));
        localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
      } catch (e) {
        console.warn('Could not save user profile:', e);
      }
      return updated;
    });

    if (soundEnabled) soundFx.play('win');
  };

  const handleNotificationModal = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      setUserProgress((prev) => ({ ...prev, notificationsEnabled: true }));
      sendLocalNotification(
        'VerbMaster Activado 🔔',
        '¡Notificaciones configuradas! Te enviaremos un recordatorio diario para mantener tu motivación.'
      );
    } else {
      alert('Activa los permisos de notificación en tu navegador para recibir recordatorios diarios.');
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col antialiased">
      {/* Top Header Navbar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        userProgress={userProgress}
        userProfile={currentProfile}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onOpenNotificationsModal={handleNotificationModal}
        onOpenUserModal={() => setShowUserModal(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeView === 'categories' && (
          <ExerciseCategoryHub
            userProfile={currentProfile}
            userProgress={userProgress}
            onSelectCategory={(mode) => setActiveView(mode)}
            onChangeUser={() => setShowUserModal(true)}
          />
        )}

        {activeView === 'verbs' && (
          <VerbExplorer
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onToggleMastered={handleToggleMastered}
            onToggleFavorite={handleToggleFavorite}
            onPracticeWithVerb={handlePracticeWithVerb}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'flashcards' && (
          <FlashcardsMode
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onRewardXp={handleRewardXp}
            onMasterVerb={(verbId) => {
              if (!userProgress.masteredVerbIds.includes(verbId)) {
                handleToggleMastered(verbId);
              }
            }}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'quiz' && (
          <WritingPracticeMode
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onRewardXp={handleRewardXp}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'listening' && (
          <ListeningPracticeMode
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onRewardXp={handleRewardXp}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'memory-game' && (
          <MemoryGameMode
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onRewardXp={handleRewardXp}
            onGameWin={handleMemoryGameWin}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'grammar' && <GrammarGuideView />}

        {activeView === 'tutorials' && <SampleTutorialsView />}

        {activeView === 'tutorial-workshop' && (
          <A2TutorialWorkshop
            verbs={ALL_VERBS}
            userProgress={userProgress}
            onRewardXp={handleRewardXp}
            onSaveCustomTutorial={handleSaveCustomTutorial}
            soundEnabled={soundEnabled}
          />
        )}

        {activeView === 'progress' && (
          <ProgressDashboard
            userProgress={userProgress}
            verbs={ALL_VERBS}
            onToggleNotificationSetting={(enabled, time) => {
              setUserProgress((prev) => ({
                ...prev,
                notificationsEnabled: enabled,
                dailyNotificationTime: time,
              }));
            }}
            soundEnabled={soundEnabled}
          />
        )}
      </main>

      {/* Celebration Modal when unlocking badge or level up */}
      {celebration && celebration.show && (
        <CelebrationModal
          title={celebration.title}
          subtitle={celebration.subtitle}
          description={celebration.description}
          iconType={celebration.iconType}
          onClose={() => setCelebration(null)}
        />
      )}

      {/* User Login & Profile Creation Modal */}
      {(showUserModal || !currentProfile) && (
        <UserLoginModal
          onSelectUser={handleSelectUser}
          existingProfiles={userProfiles}
          currentProfile={currentProfile}
          onClose={currentProfile ? () => setShowUserModal(false) : undefined}
        />
      )}

      {/* Footer with Official KETSI Branding */}
      <footer className="border-t border-white/10 bg-slate-950/60 backdrop-blur-md py-6 text-center text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <KetsiLogo size="sm" showSubtext={true} />
            <span className="text-slate-400">|</span>
            <span className="text-pink-300 font-extrabold uppercase">CREATING MY OWN TUTORIAL</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300 font-medium">
            <span className="text-[#E6007A] font-bold">KETSI Learning Center</span> • <span>Audio Pronunciación</span> • <span>Gamificación</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
