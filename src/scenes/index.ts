import type { ComponentType } from "react";
import * as A from "./Agents";
import { Coat } from "./Coat";
import { Gates } from "./Gates";
import * as K from "./Kept";
import { Lamp } from "./Lamp";
import * as M from "./Minds";
import { Layers, Names } from "./Ontology";
import { LostKeys } from "./OwnerHarm";

/** Drawings that articles place in their text with { art: name }. */
export const ART: Record<string, ComponentType> = {
  "three-names": Names, core: Layers, coat: Coat, "key-rack": LostKeys, gates: Gates,
  "ask-one": A.AskOne, "same-door": A.SameDoor, bridge: A.Bridge, "cut-page": A.CutPage, gauge: A.Gauge, mailbox: A.Mailbox, crew: A.Crew, "two-ways": A.TwoWays, middlemen: A.Middlemen,
  ninety: K.Ninety, rules: K.Rules, recall: K.RecallPair, "recall-bars": K.RecallBars, local: K.LocalPair, errors: K.ErrorShapes, exam: K.Exam, stages: K.Stages, floor: K.Floor, graph: K.GraphPair,
  "one-in-200": K.OneIn200, budget: K.Budget, jobs: K.Jobs, hours: K.Hours, "few-lines": K.FewLines, tokens: K.Tokens, skills: K.SkillBlocks, "steps-5": K.Steps5, decay: K.Decay, stale: K.Stale,
  "nine-days": K.NineDays, narrow: K.Narrow, loops: K.Loops, hundred: K.Hundred, rank: K.Rank, retold: K.Retold, marked: K.Marked, quiz: K.Quiz, hints: K.Hints, chat: K.Chat, shapes: K.Shapes, index: K.Index,
  "blind-guess": M.BlindGuess, hormone: M.Hormone, rounds: M.Rounds, audit: M.Audit, "open-page": M.OpenPage, band: M.Band, "name-tag": M.NameTag, tongues: M.Tongues, threads: M.Threads, eight: M.Eight, "two-cords": M.TwoCords,
  lamp: Lamp,
};
