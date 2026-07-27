/**
 * Fungal Surge: Hexagonal Ecological Campaign (菌潮：六边形生态战役)
 * Main Application Hub & State Manager
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  GlobalPlayerState,
  CampaignState,
  AppScreen,
  SporeTileData,
  CampaignType,
} from './types/spore';
import {
  INITIAL_PLAYER_STATE,
  SKILL_TREE_DATA,
  generateSporeWorldMap,
} from './data/sporeData';
import { MainMenu } from './components/MainMenu';
import { WorldLandingSelection } from './components/WorldLandingSelection';
import { CampaignHeader } from './components/CampaignHeader';
import { CampaignBottomNav } from './components/CampaignBottomNav';
import { SporeCampaignCanvas } from './components/SporeCampaignCanvas';
import { SkillTreeCanvas } from './components/SkillTreeCanvas';
import { PermanentSkillsPage } from './components/PermanentSkillsPage';
import { DailySupplyModal } from './components/DailySupplyModal';
import { SettlementScreen } from './components/SettlementScreen';

export default function App() {
  const [playerState, setPlayerState] = useState<GlobalPlayerState>(() => {
    const saved = localStorage.getItem('spore_player_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved state:', e);
      }
    }
    return INITIAL_PLAYER_STATE;
  });

  const [currentScreen, setCurrentScreen] = useState<AppScreen>('MAIN_MENU');
  const [selectedTileId, setSelectedTileId] = useState<string | null>('5,5');
  const [showDailySupply, setShowDailySupply] = useState(false);

  // Auto-save player state to localStorage
  useEffect(() => {
    localStorage.setItem('spore_player_state', JSON.stringify(playerState));
  }, [playerState]);

  // Main Campaign Timer Engine Loop (Runs research timers, troop move countdowns)
  useEffect(() => {
    if (!playerState.activeCampaign) return;

    const interval = setInterval(() => {
      setPlayerState((prev) => {
        if (!prev.activeCampaign) return prev;

        const campaign = { ...prev.activeCampaign };

        // 1. Progress active research node
        if (campaign.activeResearchNodeId && campaign.researchRemainingSeconds !== null) {
          const nextSec = campaign.researchRemainingSeconds - 1;
          if (nextSec <= 0) {
            // Research finished!
            const finishedNodeId = campaign.activeResearchNodeId;
            campaign.skillTree = campaign.skillTree.map((s) =>
              s.id === finishedNodeId ? { ...s, unlocked: true } : s
            );
            campaign.activeResearchNodeId = null;
            campaign.researchRemainingSeconds = null;
            campaign.dnaPoints += 2; // DNA reward on unlock
          } else {
            campaign.researchRemainingSeconds = nextSec;
          }
        }

        // 2. Progress Removal Troops & Cities
        campaign.tiles = campaign.tiles.map((tile) => {
          const updated = { ...tile };
          if (updated.removalTroop) {
            const nextMove = updated.removalTroop.moveTimerSeconds - 1;
            if (nextMove <= 0) {
              updated.removalTroop = {
                ...updated.removalTroop,
                moveTimerSeconds: 15, // reset timer
              };
            } else {
              updated.removalTroop = {
                ...updated.removalTroop,
                moveTimerSeconds: nextMove,
              };
            }
          }
          return updated;
        });

        return { ...prev, activeCampaign: campaign };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [playerState.activeCampaign?.activeResearchNodeId]);

  // Handle Start New Game -> Opens Landing Selection
  const handleStartNewGame = useCallback(() => {
    setCurrentScreen('WORLD_LANDING');
  }, []);

  // Handle Confirm Landing Point & Start Campaign
  const handleConfirmLanding = useCallback(
    (landingTileId: string, campaignType: CampaignType) => {
      const worldMap = generateSporeWorldMap(16, 12, landingTileId);

      const newCampaign: CampaignState = {
        id: `campaign_${Date.now()}`,
        campaignType,
        phaseName: '落地生根',
        currentGoal: '确立蜂巢网络初始节点，同化周围 3 个正六边形基质格',
        tiles: worldMap,
        landingTileId,
        dnaPoints: 3, // Initial 3 DNA points
        skillTree: SKILL_TREE_DATA,
        activeResearchNodeId: null,
        researchRemainingSeconds: null,
        citiesAssimilated: 0,
        coveragePercentage: 5,
        turnNumber: 1,
      };

      setPlayerState((prev) => ({
        ...prev,
        activeCampaign: newCampaign,
      }));

      setSelectedTileId(landingTileId);
      setCurrentScreen('CAMPAIGN');
    },
    []
  );

  // Handle Speedup Trigger (From Single-Hand Hotzone Button or Skill Page)
  const handleTriggerSpeedup = useCallback(() => {
    setPlayerState((prev) => {
      if (!prev.activeCampaign || !prev.activeCampaign.activeResearchNodeId) return prev;

      const campaign = { ...prev.activeCampaign };
      const speedupSeconds = prev.speedupMemoryLevel;

      if (campaign.researchRemainingSeconds !== null) {
        const nextSec = campaign.researchRemainingSeconds - speedupSeconds;
        if (nextSec <= 0) {
          // Instantly finish research!
          const finishedNodeId = campaign.activeResearchNodeId;
          campaign.skillTree = campaign.skillTree.map((s) =>
            s.id === finishedNodeId ? { ...s, unlocked: true } : s
          );
          campaign.activeResearchNodeId = null;
          campaign.researchRemainingSeconds = null;
          campaign.dnaPoints += 2;
        } else {
          campaign.researchRemainingSeconds = nextSec;
        }
      }

      return { ...prev, activeCampaign: campaign };
    });
  }, []);

  // Handle Expand to Tile
  const handleExpandToTile = useCallback((targetTileId: string) => {
    setPlayerState((prev) => {
      if (!prev.activeCampaign) return prev;

      const campaign = { ...prev.activeCampaign };
      campaign.tiles = campaign.tiles.map((t) => {
        if (t.id === targetTileId) {
          return {
            ...t,
            fungalStatus: 'newborn' as const,
            coverage: 30,
          };
        }
        return t;
      });

      return { ...prev, activeCampaign: campaign };
    });
  }, []);

  // Handle Assimilate Tile
  const handleAssimilateTile = useCallback((targetTileId: string) => {
    setPlayerState((prev) => {
      if (!prev.activeCampaign) return prev;

      const campaign = { ...prev.activeCampaign };
      campaign.tiles = campaign.tiles.map((t) => {
        if (t.id === targetTileId) {
          return {
            ...t,
            fungalStatus: 'rooted' as const,
            coverage: 100,
          };
        }
        return t;
      });

      campaign.dnaPoints += 1; // Gain 1 DNA from assimilation
      return { ...prev, activeCampaign: campaign };
    });
  }, []);

  // Handle Evolve or Upgrade Colony Nexus (菌落中枢)
  const handleEvolveColonyNexus = useCallback((targetTileId: string) => {
    setPlayerState((prev) => {
      if (!prev.activeCampaign) return prev;

      const campaign = { ...prev.activeCampaign };
      campaign.tiles = campaign.tiles.map((t) => {
        if (t.id === targetTileId) {
          const currentLevel = t.colonyNexusInfo?.level || 0;
          const nextLevel = currentLevel + 1;
          return {
            ...t,
            fungalStatus: 'rooted' as const,
            coverage: 100,
            isColonyNexus: true,
            colonyNexusInfo: {
              name: t.isCityCenter ? `${t.cityThreat?.name || '人类城市'}·宿主菌落中枢` : `第${nextLevel}代菌落中枢`,
              level: nextLevel,
              dnaYieldPerTurn: 2 + nextLevel,
              hyphaeRange: 2 + Math.floor(nextLevel / 2),
              sclerotiaBiomass: Math.min(100, 75 + nextLevel * 8),
              fruitingBodyCount: 2 + nextLevel,
              assimilatedHostType: t.isCityCenter ? '人类城市结构与地下电力网' : t.plantCommunity ? t.plantCommunity.name : '深层土质与有机基质',
            },
          };
        }
        return t;
      });

      campaign.dnaPoints += 2; // Bonus DNA for creating/upgrading a Colony Nexus
      return { ...prev, activeCampaign: campaign };
    });
  }, []);

  // Start Skill Research
  const handleStartResearch = useCallback((nodeId: string) => {
    setPlayerState((prev) => {
      if (!prev.activeCampaign) return prev;

      const campaign = { ...prev.activeCampaign };
      const node = campaign.skillTree.find((s) => s.id === nodeId);
      if (!node || campaign.dnaPoints < node.dnaCost) return prev;

      campaign.dnaPoints -= node.dnaCost;
      campaign.activeResearchNodeId = nodeId;
      campaign.researchRemainingSeconds = node.baseTimeSeconds;

      return { ...prev, activeCampaign: campaign };
    });
  }, []);

  // Upgrade Speedup Memory in Permanent Skills Page
  const handleUpgradeSpeedupMemory = useCallback(() => {
    setPlayerState((prev) => {
      const currentLv = prev.speedupMemoryLevel;
      const cost = currentLv * 50;
      if (prev.legacySpores < cost || currentLv >= 20) return prev;

      return {
        ...prev,
        legacySpores: prev.legacySpores - cost,
        speedupMemoryLevel: currentLv + 1,
      };
    });
  }, []);

  // Claim Daily Supply
  const handleClaimDailySupply = useCallback(() => {
    setPlayerState((prev) => {
      if (prev.dailySupply.hasClaimedToday) return prev;

      const rewardMap = [100, 150, 200, 250, 300, 400, 800];
      const day = prev.dailySupply.currentDay;
      const reward = rewardMap[day - 1] || 100;

      return {
        ...prev,
        legacySpores: prev.legacySpores + reward,
        dailySupply: {
          currentDay: day < 7 ? day + 1 : 1,
          lastClaimDate: new Date().toISOString().split('T')[0],
          hasClaimedToday: true,
        },
      };
    });
  }, []);

  // Delete Archive
  const handleDeleteArchive = useCallback(() => {
    localStorage.removeItem('spore_player_state');
    setPlayerState(INITIAL_PLAYER_STATE);
    setCurrentScreen('MAIN_MENU');
  }, []);

  // Active Research Task Information
  const activeCampaign = playerState.activeCampaign;
  let activeTaskName: string | null = null;
  if (activeCampaign && activeCampaign.activeResearchNodeId) {
    const activeNode = activeCampaign.skillTree.find((s) => s.id === activeCampaign.activeResearchNodeId);
    if (activeNode) activeTaskName = `研究: ${activeNode.name}`;
  }

  // Generate continuous tile list for landing selection screen
  const dummyLandingTiles = activeCampaign
    ? activeCampaign.tiles
    : generateSporeWorldMap(16, 12, '5,5');

  return (
    <div className="w-screen h-screen bg-[#0a0c10] overflow-hidden select-none font-sans text-amber-100 flex flex-col">
      {/* App Router Viewports */}
      {currentScreen === 'MAIN_MENU' && (
        <MainMenu
          playerState={playerState}
          onStartNewGame={handleStartNewGame}
          onContinueGame={() => setCurrentScreen('CAMPAIGN')}
          onOpenDailySupply={() => setShowDailySupply(true)}
          onDeleteArchive={handleDeleteArchive}
          onExitGame={() => setCurrentScreen('MAIN_MENU')}
        />
      )}

      {currentScreen === 'WORLD_LANDING' && (
        <WorldLandingSelection
          tiles={dummyLandingTiles}
          onConfirmLanding={handleConfirmLanding}
          onBackToMenu={() => setCurrentScreen('MAIN_MENU')}
        />
      )}

      {currentScreen === 'CAMPAIGN' && activeCampaign && (
        <div className="relative w-full h-full flex flex-col overflow-hidden">
          {/* Top Header */}
          <CampaignHeader
            campaign={activeCampaign}
            legacySpores={playerState.legacySpores}
            onReturnToMainMenu={() => setCurrentScreen('MAIN_MENU')}
          />

          {/* Center Map Canvas */}
          <main className="relative flex-1 w-full overflow-hidden">
            <SporeCampaignCanvas
              tiles={activeCampaign.tiles}
              selectedTileId={selectedTileId}
              onSelectTile={setSelectedTileId}
              onExpandToTile={handleExpandToTile}
              onAssimilateTile={handleAssimilateTile}
              onEvolveColonyNexus={handleEvolveColonyNexus}
            />
          </main>

          {/* Fixed Bottom Navigation & Single-Hand Hotzone Speedup Control */}
          <CampaignBottomNav
            currentScreen={currentScreen}
            onSelectScreen={setCurrentScreen}
            speedupMemoryLevel={playerState.speedupMemoryLevel}
            activeTaskName={activeTaskName}
            activeTaskRemainingSeconds={activeCampaign.researchRemainingSeconds}
            onTriggerSpeedup={handleTriggerSpeedup}
          />
        </div>
      )}

      {currentScreen === 'SKILL_TREE' && activeCampaign && (
        <div className="relative w-full h-full flex flex-col overflow-hidden">
          <SkillTreeCanvas
            skills={activeCampaign.skillTree}
            campaign={activeCampaign}
            speedupMemoryLevel={playerState.speedupMemoryLevel}
            onStartResearch={handleStartResearch}
            onTriggerSpeedup={handleTriggerSpeedup}
            onBackToCampaign={() => setCurrentScreen('CAMPAIGN')}
          />

          <CampaignBottomNav
            currentScreen={currentScreen}
            onSelectScreen={setCurrentScreen}
            speedupMemoryLevel={playerState.speedupMemoryLevel}
            activeTaskName={activeTaskName}
            activeTaskRemainingSeconds={activeCampaign.researchRemainingSeconds}
            onTriggerSpeedup={handleTriggerSpeedup}
          />
        </div>
      )}

      {currentScreen === 'PERMANENT_SKILLS' && (
        <div className="relative w-full h-full flex flex-col overflow-hidden">
          <PermanentSkillsPage
            playerState={playerState}
            onUpgradeSpeedupMemory={handleUpgradeSpeedupMemory}
            onBackToCampaign={() => setCurrentScreen(activeCampaign ? 'CAMPAIGN' : 'MAIN_MENU')}
          />

          {activeCampaign && (
            <CampaignBottomNav
              currentScreen={currentScreen}
              onSelectScreen={setCurrentScreen}
              speedupMemoryLevel={playerState.speedupMemoryLevel}
              activeTaskName={activeTaskName}
              activeTaskRemainingSeconds={activeCampaign.researchRemainingSeconds}
              onTriggerSpeedup={handleTriggerSpeedup}
            />
          )}
        </div>
      )}

      {currentScreen === 'SETTLEMENT' && activeCampaign && (
        <SettlementScreen
          campaign={activeCampaign}
          earnedSpores={300}
          onReturnToMainMenu={() => setCurrentScreen('MAIN_MENU')}
        />
      )}

      {/* Daily Supply Modal */}
      {showDailySupply && (
        <DailySupplyModal
          currentDay={playerState.dailySupply.currentDay}
          hasClaimedToday={playerState.dailySupply.hasClaimedToday}
          onClaimReward={handleClaimDailySupply}
          onClose={() => setShowDailySupply(false)}
        />
      )}
    </div>
  );
}
