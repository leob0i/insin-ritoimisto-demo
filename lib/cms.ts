/**
 * Kaikki kohteet ja palvelut haetaan tämän tiedoston kautta.
 * Kun hallintapaneeli (Payload) kytketään, vain nämä funktiot vaihdetaan.
 * Sivuihin ja komponentteihin ei tarvitse koskea.
 */
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { Lang } from "./i18n";

export const getProjects = async () => projects;
export const getProject = async (lang: Lang, slug: string) => projects.find((p) => p.slug[lang] === slug);
export const getServices = async () => services;
