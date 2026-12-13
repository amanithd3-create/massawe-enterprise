# Roblox Shorts Automation

This project is isolated on the `roblox-shorts-automation` branch so the Massawe Enterprise website's `main` branch is untouched.

## Goal
Create vertical Roblox-style horror Shorts from story briefs, then prepare approved videos for YouTube Shorts and TikTok.

## Honest technical boundary
GitHub stores the code and runs automation; it does not itself provide a free GPU or a video-generation model. Open-source video models such as CogVideoX or workflows in ComfyUI need a compatible GPU host. A standard GitHub-hosted runner is not a dependable free GPU video-rendering machine.

## Current project assets
- `stories/the-last-noob.json`: first 30-second story brief.
- `docs/production-plan.md`: planned pipeline and requirements.

## Planned pipeline
1. Validate and split a story into scene prompts.
2. Send prompts to a user-authorized ComfyUI server running an open-source video workflow.
3. Assemble scenes, narration, captions and sound into 9:16 MP4.
4. Save the MP4 as a GitHub Actions artifact for review.
5. After the owner authorizes the channels, publish through the official YouTube and TikTok APIs.

## What is not connected yet
- No GPU/ComfyUI endpoint is configured.
- No YouTube OAuth authorization is configured.
- No TikTok Content Posting API authorization is configured.

Never commit API keys, OAuth tokens, passwords or private channel credentials. Add them only as GitHub Actions secrets after authorizing the corresponding service.
