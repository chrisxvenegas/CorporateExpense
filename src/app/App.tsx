import { useState, useEffect } from 'react';
import { Receipt, Skill, GameStats } from './types/game';
import { DialogueMessage, NarrativeState } from './types/narrative';
import { dialogueTree } from './data/dialogue';
import { generateDailyReceipts } from './data/receipts';

import { SplashScreen } from './components/narrative/SplashScreen';
import { NarrativeView } from './components/narrative/NarrativeView';
import { PolicyScreen } from './components/narrative/PolicyScreen';
import { ReceiptView } from './components/minigame/ReceiptView';
import { QuotaEvaluation } from './components/QuotaEvaluation';
import { SkillTree } from './components/ResourceAllocation';

type GamePhase = 'splash' | 'narrative' | 'policy' | 'minigame' | 'evaluation' | 'skills';

function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('splash');
  const [currentDay, setCurrentDay] = useState(1);
  
  // Narrative State
  const [currentNodeId, setCurrentNodeId] = useState('day1_intro');
  const [messageHistory, setMessageHistory] = useState<DialogueMessage[]>([]);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [relationships, setRelationships] = useState({
    victoria: 0,
    chloe: 0,
    julian: 0,
  });

  // Minigame State
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [currentReceiptIndex, setCurrentReceiptIndex] = useState(0);
  const [stats, setStats] = useState<GameStats>({
    correctDecisions: 0,
    totalProcessed: 0,
    playerXP: 0,
    currentLevel: 1,
    skillPoints: 0,
    currentDay: 1,
  });
  const [skills, setSkills] = useState<Skill[]>([
    {
      id: 'data-highlighter',
      name: 'Data Highlighter',
      description: 'Automatically bolds the Amount if it is over $25.',
      cost: 1,
      purchased: false,
    },
    {
      id: 'rank-badge',
      name: 'Rank Badge',
      description: 'Adds a small icon (⭐, ⭐⭐, ⭐⭐⭐) next to the name.',
      cost: 1,
      purchased: false,
    },
    {
      id: 'cheat-sheet',
      name: 'The Cheat-Sheet',
      description: 'Keeps the Daily Rules visible during the Audit phase.',
      cost: 2,
      purchased: false,
    },
  ]);

  const [xpEarned, setXpEarned] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const [skillPointsEarned, setSkillPointsEarned] = useState(0);
  const [dailyAccuracy, setDailyAccuracy] = useState(0);

  // Initialize receipts
  useEffect(() => {
    if (gamePhase === 'minigame' && receipts.length === 0) {
      setReceipts(generateDailyReceipts(currentDay));
      setCurrentReceiptIndex(0);
      setStats((prev) => ({
        ...prev,
        correctDecisions: 0,
        totalProcessed: 0,
      }));
    }
  }, [gamePhase, currentDay, receipts.length]);

  // Initialize narrative when entering narrative phase
  useEffect(() => {
    if (gamePhase === 'narrative' && messageHistory.length === 0) {
      const node = dialogueTree[currentNodeId];
      if (node) {
        setMessageHistory(node.messages);
        setCurrentMessageIndex(0);
        setShowChoices(false);
      }
    }
  }, [gamePhase]);

  const handleSplashContinue = () => {
    setGamePhase('narrative');
  };

  const handleMessageComplete = () => {
    const node = dialogueTree[currentNodeId];
    if (!node) return;

    if (currentMessageIndex < messageHistory.length - 1) {
      setCurrentMessageIndex(currentMessageIndex + 1);
    } else {
      // All messages shown
      if (node.choices && node.choices.length > 0) {
        setShowChoices(true);
      } else if (node.transition === 'minigame') {
        setGamePhase('policy');
      } else if (node.nextNode) {
        // Move to next node
        setCurrentNodeId(node.nextNode);
        const nextNode = dialogueTree[node.nextNode];
        if (nextNode) {
          // Append next node messages to existing history
          setMessageHistory(prev => [...prev, ...nextNode.messages]);
          setCurrentMessageIndex(messageHistory.length);
          setShowChoices(false);
        }
      }
    }
  };

  const handleChoiceSelect = (choiceIndex: number) => {
    const node = dialogueTree[currentNodeId];
    if (!node || !node.choices) return;

    const choice = node.choices[choiceIndex];
    
    // Add player message
    const playerMessage: DialogueMessage = {
      character: 'player',
      text: choice.text,
      isPlayer: true,
    };

    // Add NPC response
    const updatedHistory = [
      ...messageHistory,
      playerMessage,
      ...choice.response,
    ];

    setMessageHistory(updatedHistory);
    setCurrentMessageIndex(messageHistory.length); // Start animating player message
    setShowChoices(false);

    // Apply relationship effects
    if (choice.relationshipEffects) {
      setRelationships((prev) => {
        const updated = { ...prev };
        Object.entries(choice.relationshipEffects!).forEach(([char, value]) => {
          updated[char as keyof typeof prev] = prev[char as keyof typeof prev] + value;
        });
        return updated;
      });
    }

    // After choice response, move to next node
    setTimeout(() => {
      if (node.nextNode) {
        setCurrentNodeId(node.nextNode);
        const nextNode = dialogueTree[node.nextNode];
        if (nextNode) {
          // Append next node messages to existing history instead of replacing
          setMessageHistory(prev => [...prev, ...nextNode.messages]);
          setCurrentMessageIndex(updatedHistory.length); // Continue from where we left off
          setShowChoices(false);
        }
      }
    }, choice.response.length * 500 + 1000);
  };

  const handleStartDay = () => {
    setGamePhase('minigame');
  };

  const evaluateReceipt = (receipt: Receipt, approved: boolean): boolean => {
    // Rule: Approve transactions up to $25
    if (receipt.amount <= 25) {
      return approved; // Should approve
    } else {
      return !approved; // Should reject
    }
  };

  const handleReceiptDecision = (approved: boolean) => {
    const currentReceipt = receipts[currentReceiptIndex];
    if (!currentReceipt) return;

    const isCorrect = evaluateReceipt(currentReceipt, approved);

    // Track Chloe relationship
    if (currentReceipt.employeeName === 'Chloe Martinez') {
      if (approved) {
        setRelationships((prev) => ({ ...prev, chloe: prev.chloe + 1 }));
      } else {
        setRelationships((prev) => ({ ...prev, chloe: prev.chloe - 1 }));
      }
    }

    setStats((prev) => ({
      ...prev,
      correctDecisions: prev.correctDecisions + (isCorrect ? 1 : 0),
      totalProcessed: prev.totalProcessed + 1,
    }));

    if (currentReceiptIndex < receipts.length - 1) {
      setCurrentReceiptIndex(currentReceiptIndex + 1);
    } else {
      calculateShiftResults();
    }
  };

  const calculateNextLevelXP = (level: number) => {
    return Math.floor(100 * Math.pow(level, 1.5));
  };

  const calculateShiftResults = () => {
    const accuracy = stats.totalProcessed > 0
      ? (stats.correctDecisions / stats.totalProcessed) * 100
      : 0;

    setDailyAccuracy(accuracy);

    let earnedXP = 0;
    if (accuracy === 100) {
      earnedXP = 100;
    } else if (accuracy >= 80) {
      earnedXP = 60;
    } else {
      earnedXP = 20;
    }

    setXpEarned(earnedXP);

    const newXP = stats.playerXP + earnedXP;
    let tempXP = newXP;
    let tempLevel = stats.currentLevel;
    let levelsGained = 0;

    while (tempXP >= calculateNextLevelXP(tempLevel)) {
      tempXP -= calculateNextLevelXP(tempLevel);
      tempLevel += 1;
      levelsGained += 1;
    }

    if (levelsGained > 0) {
      setLeveledUp(true);
      setSkillPointsEarned(levelsGained);
      setStats((prev) => ({
        ...prev,
        playerXP: newXP,
        currentLevel: tempLevel,
        skillPoints: prev.skillPoints + levelsGained,
      }));
    } else {
      setLeveledUp(false);
      setStats((prev) => ({
        ...prev,
        playerXP: newXP,
      }));
    }

    setGamePhase('evaluation');
  };

  const handlePurchaseSkill = (skillId: string) => {
    const skill = skills.find((s) => s.id === skillId);
    if (!skill || skill.purchased || stats.skillPoints < skill.cost) return;

    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, purchased: true } : s))
    );

    setStats((prev) => ({
      ...prev,
      skillPoints: prev.skillPoints - skill.cost,
    }));
  };

  const handleSkillsComplete = () => {
    // In future, transition to post-work narrative
    // For now, end of day
    alert('Day 1 Complete! More content coming soon.');
  };

  const getLocation = () => {
    const node = dialogueTree[currentNodeId];
    if (currentNodeId.includes('victoria') || currentNodeId.includes('intro')) {
      return 'BOSS OFFICE';
    }
    return 'HOME';
  };

  const hasDataHighlighter = skills.find((s) => s.id === 'data-highlighter')?.purchased || false;

  return (
    <div className="h-screen w-screen max-w-[390px] max-h-[844px] mx-auto bg-[#e2dcca] overflow-hidden relative">
      {gamePhase === 'splash' && (
        <SplashScreen dayNumber={currentDay} onContinue={handleSplashContinue} />
      )}

      {gamePhase === 'narrative' && (
        <NarrativeView
          location={getLocation()}
          messages={messageHistory}
          currentMessageIndex={currentMessageIndex}
          choices={dialogueTree[currentNodeId]?.choices}
          showChoices={showChoices}
          onMessageComplete={handleMessageComplete}
          onChoiceSelect={handleChoiceSelect}
        />
      )}

      {gamePhase === 'policy' && <PolicyScreen onStartDay={handleStartDay} />}

      {gamePhase === 'minigame' && receipts[currentReceiptIndex] && (
        <ReceiptView
          receipt={receipts[currentReceiptIndex]}
          onApprove={() => handleReceiptDecision(true)}
          onReject={() => handleReceiptDecision(false)}
          highlightAmount={hasDataHighlighter}
        />
      )}

      {gamePhase === 'evaluation' && (
        <QuotaEvaluation
          correctDecisions={stats.correctDecisions}
          totalProcessed={stats.totalProcessed}
          xpEarned={xpEarned}
          currentXP={stats.playerXP}
          currentLevel={stats.currentLevel}
          nextLevelXP={calculateNextLevelXP(stats.currentLevel)}
          leveledUp={leveledUp}
          skillPointsEarned={skillPointsEarned}
          onAccessSkills={() => setGamePhase('skills')}
        />
      )}

      {gamePhase === 'skills' && (
        <SkillTree
          skills={skills}
          skillPoints={stats.skillPoints}
          currentLevel={stats.currentLevel}
          onPurchase={handlePurchaseSkill}
          onProceed={handleSkillsComplete}
        />
      )}
    </div>
  );
}

export default App;