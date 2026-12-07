export type SceneId =
  | '01_dorm_mirror'
  | '01a_wear'
  | '01b_safe'
  | '02_hallway'
  | '02a_speak'
  | '02b_quiet'
  | '03_night_phone'
  | '03a_truth'
  | '03b_hide'
  | '04_end_free'
  | '04_end_middle'
  | '04_end_trapped';

export type SceneKind = 'choice' | 'consequence' | 'ending';

export type SceneMood = 'morning' | 'campus' | 'tension' | 'night' | 'dawn' | 'overcast' | 'trapped';

export interface SubtitleBeat {
  text: string;
  atProgress: number;
}

export interface VnChoice {
  id: 'A' | 'B';
  label: string;
  subtext: string;
  courageDelta: 0 | 1;
  targetSceneId: SceneId;
  decisionSummary: string;
  unlockCodexIds: string[];
}

export interface Sosc3SceneBridge {
  conceptTitle: string;
  theorists: string;
  plainExplanation: string;
  shortTakeaway: string;
  tags: string[];
}

export interface VnScene {
  id: SceneId;
  kind: SceneKind;
  dayStep: 1 | 2 | 3 | 4;
  timeLabel: string;
  locationLabel: string;
  title: string;
  image: string;
  voiceFile: string;
  mood: SceneMood;
  beats: SubtitleBeat[];
  fullTranscript: string;
  question?: string;
  choices?: [VnChoice, VnChoice];
  nextSceneId?: SceneId | 'DYNAMIC_ENDING';
  unlockCodexIds: string[];
  sosc3Bridge: Sosc3SceneBridge;
}

export interface ChoiceRecord {
  dayStep: 1 | 2 | 3;
  timeLabel: string;
  choiceId: 'A' | 'B';
  label: string;
  isCourage: boolean;
}

export interface StoryBridgeItem {
  id: string;
  sceneId: SceneId;
  image: string;
  timeLabel: string;
  momentTitle: string;
  oneLiner: string;
  choiceALabel: string;
  choiceAConcept: string;
  choiceBLabel: string;
  choiceBConcept: string;
  conceptTags: string[];
}

export interface EndingCompareItem {
  sceneId: SceneId;
  image: string;
  badge: string;
  title: string;
  requirement: string;
  coreConcept: string;
  oneLiner: string;
  tone: 'trapped' | 'middle' | 'free';
}

export interface GraderJumpItem {
  id: SceneId;
  group: 'moments' | 'consequences' | 'endings';
  label: string;
  tag: string;
}

export interface CodexEntry {
  id: string;
  code: string;
  moduleTag: string;
  courseOutcome: 'CO1' | 'CO2' | 'CO3' | 'CO4';
  title: string;
  theorist: string;
  taglishSummary: string;
  philippineContext: string;
}

export interface CourseOutcomeRow {
  code: 'CO1' | 'CO2' | 'CO3' | 'CO4';
  title: string;
  focus: string;
  gameMapping: string;
  keyTheories: string;
}

export interface ScholarlyReference {
  id: string;
  citation: string;
  moduleTag: string;
  usage: string;
}
