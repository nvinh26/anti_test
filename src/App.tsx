import { useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { type ActiveLesson, LessonView } from './components/LessonView';
import { ProfileModal } from './components/ProfileModal';
import { ProgressView } from './components/ProgressView';
import { SpeedChallengeView } from './components/SpeedChallengeView';
import { TheoryModal } from './components/TheoryModal';
import { ToolsView } from './components/ToolsView';
import { WorksheetModal } from './components/WorksheetModal';
import { getTopicById } from './data/curriculum';
import { generateGradeExam, generateLesson, generateTableQuiz } from './engine/questionGenerator';
import { useProgress } from './hooks/useProgress';
import type { AppTab, GradeLevel, TopicMeta } from './types/math';
import { playClickSound } from './utils/sound';
import { stopSpeaking } from './utils/speech';

export function App() {
  const {
    progress,
    setSelectedGrade,
    toggleSound,
    updateProfile,
    recordAnswer,
    completeLessonSession,
    completeSpeedSession,
    resetProgress,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [theoryTopic, setTheoryTopic] = useState<TopicMeta | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [worksheetOpen, setWorksheetOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState<ActiveLesson | null>(null);
  const [lessonKey, setLessonKey] = useState(0);

  const handleSelectTab = (tab: AppTab) => {
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setActiveLesson(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGrade = (grade: GradeLevel) => {
    playClickSound(progress.soundEnabled);
    setSelectedGrade(grade);
  };

  const startTopicLesson = (topic: TopicMeta) => {
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setTheoryTopic(null);
    setLessonKey((k) => k + 1);
    setActiveLesson({
      topicId: topic.id,
      title: topic.title,
      grade: topic.grade,
      kind: 'lesson',
      questions: generateLesson(topic.id, 8),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startTopicById = (topicId: string) => {
    const topic = getTopicById(topicId);
    if (topic) startTopicLesson(topic);
  };

  const startGradeExam = (grade: GradeLevel) => {
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setLessonKey((k) => k + 1);
    setActiveLesson({
      topicId: `exam-grade-${grade}`,
      title: `Đề tổng hợp Lớp ${grade}`,
      grade,
      kind: 'exam',
      questions: generateGradeExam(grade, 10),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startMistakeReview = () => {
    const batch = progress.mistakeBank.slice(0, 8);
    if (batch.length === 0) return;
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setLessonKey((k) => k + 1);
    setActiveLesson({
      topicId: 'mistake-review',
      title: 'Ôn tập Sổ tay lỗi sai',
      grade: progress.selectedGrade,
      kind: 'review',
      questions: batch.map((m) => m.question),
      mistakeKeys: batch.map((m) => m.key),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startTableDrill = (tableNum: number) => {
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setLessonKey((k) => k + 1);
    setActiveLesson({
      topicId: `table-${tableNum}`,
      title: `Bảng nhân chia ${tableNum}`,
      grade: tableNum <= 5 ? 2 : 3,
      kind: 'table',
      tableNum,
      questions: generateTableQuiz(tableNum, 8),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const replayActiveLesson = () => {
    if (!activeLesson) return;
    stopSpeaking();
    playClickSound(progress.soundEnabled);
    setLessonKey((k) => k + 1);
    if (activeLesson.kind === 'table' && activeLesson.tableNum) {
      setActiveLesson({
        ...activeLesson,
        questions: generateTableQuiz(activeLesson.tableNum, 8),
      });
    } else if (activeLesson.kind === 'exam') {
      setActiveLesson({
        ...activeLesson,
        questions: generateGradeExam(activeLesson.grade, 10),
      });
    } else if (activeLesson.kind === 'review') {
      const remaining = progress.mistakeBank.slice(0, 8);
      if (remaining.length === 0) {
        setActiveLesson(null);
        return;
      }
      setActiveLesson({
        ...activeLesson,
        questions: remaining.map((m) => m.question),
        mistakeKeys: remaining.map((m) => m.key),
      });
    } else {
      setActiveLesson({
        ...activeLesson,
        questions: generateLesson(activeLesson.topicId, 8),
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell" data-grade={progress.selectedGrade}>
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        totalStars={progress.totalStars}
        streakDays={progress.streakDays}
        soundEnabled={progress.soundEnabled}
        onToggleSound={toggleSound}
        playerName={progress.playerName}
        avatarId={progress.avatarId}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <main className="app-main">
        {activeLesson ? (
          <LessonView
            key={lessonKey}
            lesson={activeLesson}
            soundEnabled={progress.soundEnabled}
            avatarId={progress.avatarId}
            playerName={progress.playerName}
            totalStars={progress.totalStars}
            onRecordAnswer={recordAnswer}
            onFinishLesson={completeLessonSession}
            onReplay={replayActiveLesson}
            onExit={() => {
              stopSpeaking();
              playClickSound(progress.soundEnabled);
              setActiveLesson(null);
            }}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeView
                selectedGrade={progress.selectedGrade}
                progress={progress}
                soundEnabled={progress.soundEnabled}
                onRecordAnswer={recordAnswer}
                onSelectGrade={handleSelectGrade}
                onStartTopic={startTopicLesson}
                onStartGradeExam={startGradeExam}
                onStartMistakeReview={startMistakeReview}
                onOpenTheory={(t) => {
                  playClickSound(progress.soundEnabled);
                  setTheoryTopic(t);
                }}
                onOpenWorksheet={() => setWorksheetOpen(true)}
                onOpenProfile={() => setProfileOpen(true)}
                onGoSpeed={() => handleSelectTab('speed')}
                onGoTools={() => handleSelectTab('tools')}
              />
            )}

            {activeTab === 'speed' && (
              <SpeedChallengeView
                initialGrade={progress.selectedGrade}
                progress={progress}
                soundEnabled={progress.soundEnabled}
                onRecordAnswer={recordAnswer}
                onFinishSpeed={completeSpeedSession}
              />
            )}

            {activeTab === 'tools' && (
              <ToolsView
                onStartTableDrill={startTableDrill}
                onStartTopicById={startTopicById}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressView
                progress={progress}
                onReset={resetProgress}
                onOpenProfile={() => setProfileOpen(true)}
                onOpenWorksheet={() => setWorksheetOpen(true)}
                onStartMistakeReview={startMistakeReview}
              />
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        Vườn Toán Nhỏ · Luyện toán tiểu học Lớp 1 – Lớp 5 · Tiến độ tự động lưu trên trình duyệt của bạn
      </footer>

      <TheoryModal
        topic={theoryTopic}
        onClose={() => setTheoryTopic(null)}
        onStartTopic={startTopicLesson}
      />

      {profileOpen && (
        <ProfileModal
          currentName={progress.playerName}
          currentAvatar={progress.avatarId}
          onSave={updateProfile}
          onClose={() => setProfileOpen(false)}
        />
      )}

      {worksheetOpen && (
        <WorksheetModal
          initialGrade={progress.selectedGrade}
          playerName={progress.playerName}
          onClose={() => setWorksheetOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
