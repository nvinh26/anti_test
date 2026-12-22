import { useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { type ActiveLesson, LessonView } from './components/LessonView';
import { ProgressView } from './components/ProgressView';
import { SpeedChallengeView } from './components/SpeedChallengeView';
import { TheoryModal } from './components/TheoryModal';
import { ToolsView } from './components/ToolsView';
import { generateLesson, generateTableQuiz } from './engine/questionGenerator';
import { useProgress } from './hooks/useProgress';
import type { AppTab, GradeLevel, TopicMeta } from './types/math';
import { playClickSound } from './utils/sound';

export function App() {
  const {
    progress,
    setSelectedGrade,
    toggleSound,
    recordAnswer,
    completeLessonSession,
    completeSpeedSession,
    resetProgress,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [theoryTopic, setTheoryTopic] = useState<TopicMeta | null>(null);
  const [activeLesson, setActiveLesson] = useState<ActiveLesson | null>(null);
  const [lessonKey, setLessonKey] = useState(0);

  const handleSelectTab = (tab: AppTab) => {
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

  const startTableDrill = (tableNum: number) => {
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
    playClickSound(progress.soundEnabled);
    setLessonKey((k) => k + 1);
    if (activeLesson.kind === 'table' && activeLesson.tableNum) {
      setActiveLesson({
        ...activeLesson,
        questions: generateTableQuiz(activeLesson.tableNum, 8),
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
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        totalStars={progress.totalStars}
        streakDays={progress.streakDays}
        soundEnabled={progress.soundEnabled}
        onToggleSound={toggleSound}
      />

      <main className="app-main">
        {activeLesson ? (
          <LessonView
            key={lessonKey}
            lesson={activeLesson}
            soundEnabled={progress.soundEnabled}
            onRecordAnswer={recordAnswer}
            onFinishLesson={completeLessonSession}
            onReplay={replayActiveLesson}
            onExit={() => {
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
                onOpenTheory={(t) => {
                  playClickSound(progress.soundEnabled);
                  setTheoryTopic(t);
                }}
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

            {activeTab === 'tools' && <ToolsView onStartTableDrill={startTableDrill} />}

            {activeTab === 'progress' && (
              <ProgressView progress={progress} onReset={resetProgress} />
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
    </div>
  );
}

export default App;
